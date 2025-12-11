package com.yogaguru.classifier

import android.content.res.AssetFileDescriptor
import android.util.Log
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import org.tensorflow.lite.Interpreter
import java.io.FileInputStream
import java.nio.MappedByteBuffer
import java.nio.channels.FileChannel
import java.util.concurrent.ConcurrentHashMap

class YogaClassifierModule : Module() {
    private val interpreters = ConcurrentHashMap<String, Interpreter>()
    
    override fun definition() = ModuleDefinition {
        Name("YogaClassifier")

        AsyncFunction("predictData") { modelName: String, keypoints: List<Double> ->
            predictData(modelName, keypoints)
        }

        AsyncFunction("preloadModel") { modelName: String ->
            preloadModel(modelName)
        }

        AsyncFunction("unloadModel") { modelName: String ->
            unloadModel(modelName)
        }

        OnDestroy {
            // Clean up all interpreters when module is destroyed
            interpreters.values.forEach { it.close() }
            interpreters.clear()
        }
    }

    private fun predictData(modelName: String, keypoints: List<Double>): Double {
        try {
            // Get or create interpreter for this model
            val interpreter = interpreters.getOrPut(modelName) {
                val modelFile = loadModelFile("$modelName.tflite")
                Interpreter(modelFile)
            }

            // Convert keypoints list to 2D float array [1][n]
            val inputArray = Array(1) { FloatArray(keypoints.size) }
            keypoints.forEachIndexed { index, value ->
                inputArray[0][index] = value.toFloat()
            }

            // Prepare output array
            val outputArray = Array(1) { FloatArray(1) }

            // Run inference
            interpreter.run(inputArray, outputArray)

            val result = outputArray[0][0].toDouble()
            Log.d(TAG, "Prediction for model $modelName: $result")

            return result
        } catch (e: Exception) {
            Log.e(TAG, "Error during prediction with model $modelName", e)
            throw Exception("Failed to predict data: ${e.message}")
        }
    }

    private fun preloadModel(modelName: String) {
        try {
            if (!interpreters.containsKey(modelName)) {
                val modelFile = loadModelFile("$modelName.tflite")
                interpreters[modelName] = Interpreter(modelFile)
                Log.d(TAG, "Preloaded model: $modelName")
            } else {
                Log.d(TAG, "Model already loaded: $modelName")
            }
        } catch (e: Exception) {
            Log.e(TAG, "Error preloading model $modelName", e)
            throw Exception("Failed to preload model: ${e.message}")
        }
    }

    private fun unloadModel(modelName: String) {
        interpreters.remove(modelName)?.let {
            it.close()
            Log.d(TAG, "Unloaded model: $modelName")
        }
    }

    private fun loadModelFile(modelName: String): MappedByteBuffer {
        try {
            val assetManager = appContext.reactContext?.assets
                ?: throw Exception("Unable to access assets")

            val fileDescriptor: AssetFileDescriptor = assetManager.openFd(modelName)
            val inputStream = FileInputStream(fileDescriptor.fileDescriptor)
            val fileChannel: FileChannel = inputStream.channel
            val startOffset = fileDescriptor.startOffset
            val declaredLength = fileDescriptor.declaredLength

            return fileChannel.map(FileChannel.MapMode.READ_ONLY, startOffset, declaredLength)
        } catch (e: Exception) {
            Log.e(TAG, "Error loading model file: $modelName", e)
            throw Exception("Failed to load model file $modelName: ${e.message}")
        }
    }

    companion object {
        private const val TAG = "YogaClassifierModule"
    }
}
