<script>
  // فتح النافذة وتعبئة اسم المنتج تلقائياً
  function openModal(productName) {
    document.getElementById('custProduct').value = 'productName';
    document.getElementById('checkoutModal').style.display = 'flex';
  }
'
  // إغلاق النافذة
  function closeModal() {
    document.getElementById('checkoutModal').style.display = 'none';
  }
</script>
