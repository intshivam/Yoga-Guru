import { ConfigPlugin } from '@expo/config-plugins';
import withYogaClassifierAssets from './withYogaClassifierAssets';

interface YogaClassifierPluginProps {
  modelsPath?: string;
}

const withYogaClassifier: ConfigPlugin<YogaClassifierPluginProps> = (
  config,
  props = {}
) => {
  return withYogaClassifierAssets(config, props);
};

export default withYogaClassifier;
