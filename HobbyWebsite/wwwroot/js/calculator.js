$(function () {

    const hourlyRate = 35;

    $("#calcBtn").on("click", function () {

        $("#hoursError").hide();

        const hours = parseFloat($("#hours").val());

        // Validation
        if (isNaN(hours) || hours <= 0) {
            $("#total").val("");
            $("#hoursError").show();
            return;
        }

        const total = hours * hourlyRate;

        $("#total").val(
            total.toLocaleString("en-US", {
                style: "currency",
                currency: "USD"
            })
        );
    });
});
