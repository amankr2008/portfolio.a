document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");
    const musicStatus = document.getElementById("musicStatus");

    if (!music || !musicBtn) {
        console.log("Music elements not found");
        return;
    }

    musicBtn.addEventListener("click", async () => {

        try {

            if (music.paused) {

                await music.play();

                musicBtn.innerHTML = "⏸";
                musicStatus.textContent = "Now Playing";

            } else {

                music.pause();

                musicBtn.innerHTML = "▶";
                musicStatus.textContent = "Paused";

            }

        } catch (error) {

            console.error("Music Error:", error);

            alert("Music file load nahi ho rahi. js/aman song 1.mp3 check karo.");

        }

    });

});

<script>
const btn = document.getElementById("musicBtn");
const music = document.getElementById("bgMusic");

btn.onclick = function() {

    if(music.paused){

        music.play();

        btn.innerHTML = "⏸ Pause Music";

    }else{

        music.pause();

        btn.innerHTML = "🎵 Play Music";

    }

};
</script>