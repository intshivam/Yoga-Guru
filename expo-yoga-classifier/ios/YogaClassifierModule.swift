import ExpoModulesCore
import TensorFlowLite

public class YogaClassifierModule: Module {
    private var interpreters: [String: Interpreter] = [:]
    
    public func definition() -> ModuleDefinition {
        Name("YogaClassifier")
        
        AsyncFunction("predictData") { (modelName: String, keypoints: [Double]) -> Double in
            return try self.predictData(modelName: modelName, keypoints: keypoints)
        }
        
        AsyncFunction("preloadModel") { (modelName: String) in
            try self.preloadModel(modelName: modelName)
        }
        
        AsyncFunction("unloadModel") { (modelName: String) in
            self.unloadModel(modelName: modelName)
        }
        
        OnDestroy {
            self.interpreters.removeAll()
        }
    }
    
    private func predictData(modelName: String, keypoints: [Double]) throws -> Double {
        do {
            // Get or create interpreter for this model
            if interpreters[modelName] == nil {
                let modelPath = try getModelPath(modelName: "\(modelName).tflite")
                interpreters[modelName] = try Interpreter(modelPath: modelPath)
                try interpreters[modelName]?.allocateTensors()
            }
            
            guard let interpreter = interpreters[modelName] else {
                throw YogaClassifierError.interpreterNotFound
            }
            
            // Convert keypoints to Float32 array
            let inputData = Data(copyingBufferOf: keypoints.map { Float32($0) })
            
            // Copy input data to input tensor
            try interpreter.copy(inputData, toInputAt: 0)
            
            // Run inference
            try interpreter.invoke()
            
            // Get output tensor
            let outputTensor = try interpreter.output(at: 0)
            
            // Convert output to Double
            let results: [Float32] = outputTensor.data.toArray(type: Float32.self)
            let result = Double(results[0])
            
            print("YogaClassifier: Prediction for model \(modelName): \(result)")
            
            return result
        } catch {
            print("YogaClassifier: Error during prediction with model \(modelName): \(error)")
            throw YogaClassifierError.predictionFailed(error.localizedDescription)
        }
    }
    
    private func preloadModel(modelName: String) throws {
        if interpreters[modelName] == nil {
            let modelPath = try getModelPath(modelName: "\(modelName).tflite")
            interpreters[modelName] = try Interpreter(modelPath: modelPath)
            try interpreters[modelName]?.allocateTensors()
            print("YogaClassifier: Preloaded model: \(modelName)")
        } else {
            print("YogaClassifier: Model already loaded: \(modelName)")
        }
    }
    
    private func unloadModel(modelName: String) {
        interpreters.removeValue(forKey: modelName)
        print("YogaClassifier: Unloaded model: \(modelName)")
    }
    
    private func getModelPath(modelName: String) throws -> String {
        guard let modelPath = Bundle.main.path(forResource: modelName.replacingOccurrences(of: ".tflite", with: ""), ofType: "tflite") else {
            throw YogaClassifierError.modelNotFound(modelName)
        }
        return modelPath
    }
}

enum YogaClassifierError: Error {
    case modelNotFound(String)
    case interpreterNotFound
    case predictionFailed(String)
}

extension Data {
    init<T>(copyingBufferOf array: [T]) {
        self = array.withUnsafeBufferPointer(Data.init)
    }
    
    func toArray<T>(type: T.Type) -> [T] where T: ExpressibleByIntegerLiteral {
        var array = Array<T>(repeating: 0, count: self.count / MemoryLayout<T>.stride)
        _ = array.withUnsafeMutableBytes { copyBytes(to: $0) }
        return array
    }
}
