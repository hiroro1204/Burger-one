/**
 * 必要なモジュールを最初にインポート
 */
import { switchViewport } from "./utility/switch-viewport.js";
import { initializeKvLogoAnimation } from "./component/kv-logo-animation.js";
import { initializeConceptImageAnimation } from "./component/concept-image-animation.js";

/**
 * 初期化処理
 */
switchViewport();
initializeKvLogoAnimation();
initializeConceptImageAnimation();
