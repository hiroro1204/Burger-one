/**
 * KVロゴのアニメーション
 */
export const initializeKvLogoAnimation = () => {
  const logoImg = document.querySelector(".top-kv-logo img");
  const logoContainer = document.querySelector(".top-kv-logo");

  if (!logoImg || !logoContainer) return;

  // 画像が既にロードされている場合
  if (logoImg.complete && logoImg.naturalHeight !== 0) {
    logoContainer.classList.add("is-loaded");
    return;
  }

  // 画像のロードを待つ
  logoImg.addEventListener("load", () => {
    logoContainer.classList.add("is-loaded");
  });

  // エラー時のフォールバック
  logoImg.addEventListener("error", () => {
    logoContainer.classList.add("is-loaded");
  });
};

