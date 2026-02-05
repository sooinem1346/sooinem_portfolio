document.addEventListener('DOMContentLoaded', () => {


  const groupPhoto = document.querySelector('.main-visure div:nth-child(2)');
  if (groupPhoto) groupPhoto.classList.add('fade');

  const fadeEls = document.querySelectorAll('.fade');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');  
        } else {
          entry.target.classList.remove('show'); 
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -10% 0px"
    }
  );

  fadeEls.forEach((el) => io.observe(el));

  /* =========================
     1. Swiper 초기화
  ========================= */

  const swiper = new Swiper('.video-swiper', {
    loop: true,
    centeredSlides: true,
    slidesPerView: "auto",
    spaceBetween: 30,

    speed: 300,
    grabCursor: true,
    watchSlidesProgress: true,

    slidesOffsetBefore : 80,
    slidesOffsetAfter : 80,
  });

  /* =========================
     2. 영상 클릭 재생 / 정지
        - 하나만 재생
        - 소리 ON
  ========================= */

  const videos = document.querySelectorAll('.video-item');

  videos.forEach(video => {
    video.pause();
    video.currentTime = 0;
    video.muted = true;

    video.addEventListener('click', (e) => {
      e.stopPropagation();

      // 다른 영상 전부 정지
      videos.forEach(v => {
        if (v !== video) {
          v.pause();
          v.currentTime = 0;
          v.muted = true;
        }
      });

      // 현재 영상 토글
      if (video.paused) {
        video.muted = false;
        video.play();
      } else {
        video.pause();
      }
    });
  });

  /* =========================
     3. 슬라이드 이동 시
        모든 영상 정지
  ========================= */

  swiper.on('slideChange', () => {
    videos.forEach(video => {
      video.pause();
      video.currentTime = 0;
      video.muted = true;
    });
  });

});

document.addEventListener("DOMContentLoaded", () => {
  const faceItems = document.querySelectorAll(".member li");
  const nameButtons = document.querySelectorAll(".name button");
  const profiles = document.querySelectorAll(".box > ul");
  const profileArea = document.querySelector(".profile");

  function openProfile(memberName, triggerEl) {
      const triggerTop =
          triggerEl.getBoundingClientRect().top -
          profileArea.getBoundingClientRect().top;

      profiles.forEach(profile => {
          if (profile.classList.contains(memberName)) {
              profile.classList.add("active");
          } else {
              profile.classList.remove("active");
          }
      });
  }

  faceItems.forEach(item => {
      item.addEventListener("click", () => {
          openProfile(item.dataset.member, item);
      });
  });

  nameButtons.forEach(btn => {
      btn.addEventListener("click", () => {
          const member = btn.dataset.member;
          const face = document.querySelector(
              `.member li[data-member="${member}"]`
          );
          openProfile(member, face);
      });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const target = document.querySelector('.fade-up');

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        // observer.unobserve(entry.target); // 한 번만 실행
      }
    },
    { threshold: 0.3 }
  );

  observer.observe(target);
});
