/**
 * KVロゴのアニメーション
 */
export const initializeKvLogoAnimation = () => {
  const logoImg = document.querySelector(".js-kv-logo");

  if (!logoImg) return;

  // GSAPアニメーションの設定
  const tl = gsap.timeline({ delay: 0.5 }); // 0.5秒の遅延を追加

  // 画像が既にロードされている場合
  if (logoImg.complete && logoImg.naturalHeight !== 0) {
    tl.fromTo(
      logoImg,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power2.out" }
    );
    return;
  }

  // 画像のロードを待つ
  logoImg.addEventListener("load", () => {
    tl.fromTo(
      logoImg,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power2.out" }
    );
  });

  // エラー時のフォールバック
  logoImg.addEventListener("error", () => {
    tl.fromTo(
      logoImg,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power2.out" }
    );
  });
};
