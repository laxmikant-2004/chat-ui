$(document).ready(function () {

    console.log("JS Loaded");

    // Button click
    $("#sendBtn").click(function () {
        sendMessage();
    });

    // Enter key
    $("#message").keydown(function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            sendMessage();
        }
    });

});

function sendMessage() {

    let text = $("#message").val().trim();

    if (text === "") return;

    // Add user message
    $("#chat-box").append(
        "<div class='message user'>" + text + "</div>"
    );

    // Clear input
    $("#message").val("");

    // Scroll down
    $("#chat-box").scrollTop($("#chat-box")[0].scrollHeight);

    // Show typing
    $("#typing").removeClass("d-none");

    // Fake AI reply
    setTimeout(function () {

        $("#typing").addClass("d-none");

        $("#chat-box").append(
            "<div class='message bot'>This is AI reply</div>"
        );

        $("#chat-box").scrollTop($("#chat-box")[0].scrollHeight);

    }, 1500);
}