const videos = document.querySelectorAll('.story-video');

videos.forEach(video => {
    video.addEventListener('mouseenter', () => {
        video.muted = false; // Ovozni yoqish
        video.play().catch(error => {
            // Brauzer bloklasa, ovozsiz yurgizadi
            video.muted = true;
            video.play();
        });
    });

    video.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0; // Chiqqanda boshiga qaytaradi
    });
});