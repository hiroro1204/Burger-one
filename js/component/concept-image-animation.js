/**
 * Concept画像のスクロールアニメーション
 */
export const initializeConceptImageAnimation = () => {
  const conceptImage = document.querySelector(".js-concept-image");

  if (!conceptImage) return;

  // GSAPとScrollTriggerを使用
  gsap.registerPlugin(ScrollTrigger);

  // 初期状態を設定
  gsap.set(conceptImage, { scale: 0 });

  // スクロールアニメーション
  gsap.to(conceptImage, {
    scale: 1,
    duration: 0.6,
    ease: "back.out(1.7)",
    scrollTrigger: {
      trigger: conceptImage,
      start: "top 70%",
      toggleActions: "play none none none",
    },
  });
};
