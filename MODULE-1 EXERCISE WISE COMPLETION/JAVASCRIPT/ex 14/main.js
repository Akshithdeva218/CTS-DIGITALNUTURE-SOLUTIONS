$(document).ready(function ()
{
    // Click Event

    $("#registerBtn").click(function ()
    {
        alert("Event Registered Successfully!");
    });

    // Fade Out

    $("#hideBtn").click(function ()
    {
        $(".event-card").fadeOut(1000);
    });

    // Fade In

    $("#showBtn").click(function ()
    {
        $(".event-card").fadeIn(1000);
    });

    // Framework Benefit

    $("#frameworkBenefit").text(
        "React and Vue make large applications easier to manage using reusable components."
    );

    console.log(
        "Benefit: React/Vue provide reusable components and better state management."
    );
});