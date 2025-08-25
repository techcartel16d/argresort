function dateFormatYYYYMMDD(dateInput) {
  const date = new Date(dateInput);

  if (isNaN(date)) {
    console.error("Invalid date input:", dateInput);
    return '';
  }

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${year}-${month}-${day}`; // ✅ yyyy-mm-dd
}

export default dateFormatYYYYMMDD;
