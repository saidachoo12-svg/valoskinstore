<script>
document.getElementById("paymentForm").addEventListener("submit", function(e) {
    e.preventDefault(); // stop form from reloading page

    // get selected option
    const choice = document.querySelector('input[name="payment"]:checked').value;

    // redirect based on selected payment method
    if (choice === "bank") {
        window.location.href = "bank.html";
    } else if (choice === "ewallet") {
        window.location.href = "ewallet.html";
    } else if (choice === "vp") {
        window.location.href = "vp.html";
    }
});
</script>
