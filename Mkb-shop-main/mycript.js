<script>
  const buttons = document.querySelectorAll(".add-to-cart");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = button.getAttribute("data-price");
      const image = button.getAttribute("data-image");

      // تخزين البيانات مؤقتًا
      localStorage.setItem("selectedProduct", JSON.stringify({ name, price, image }));

      // الانتقال لصفحة الفورم
      window.location.href = "form.html";
    });
  });
</script>