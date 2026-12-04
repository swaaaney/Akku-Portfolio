
/* =====================================
   SPOTIFY — INTERACTIVE VINYL
===================================== */

window.onSpotifyIframeApiReady = (IFrameAPI) => {

    const container = document.getElementById("spotify-embed");
    const record = document.getElementById("music-record");

    if (!container || !record) return;

    const options = {
        uri: "spotify:playlist:4qmbOQo6H9eUEfd6tsCA8s",
        width: "100%",
        height: 352,
        theme: "dark"
    };

    IFrameAPI.createController(
        container,
        options,
        (controller) => {

            controller.addListener("ready", () => {
                record.classList.remove("spotify-playing");
            });

            controller.addListener("playback_update", (event) => {

                const state = event.data;

                const finished =
                    state.duration > 0 &&
                    state.position >= state.duration;

                const playing =
                    state.isPaused === false &&
                    !state.isBuffering &&
                    !finished;

                record.classList.toggle(
                    "spotify-playing",
                    playing
                );

            });

        }
    );

};

