const carCollection = ["toyota", "fiat", "honda", "bmw"];

const updateCarCollection = (carBrand) => {
  const isExist = carCollection.includes(carBrand);

  if (!isExist) carCollection.push(carBrand);
    return isExist
      ? `${carBrand} has already existed in the ${carCollection.indexOf(carBrand) + 1} position of car collection.`
      : `new car collection is : ${carCollection.join(',')}.`
}
  

//ผลลัพธ์ที่ควรได้จาก Example casew
//ในกรณีที่ยังไม่มียี่ห้อรถใน carCollection
console.log(updateCarCollection("audi")); //new car collection is : toyota,fiat,honda,bmw,audi.

//ในกรณีที่มียี่ห้อรถใน carCollection
console.log(updateCarCollection("toyota")); //toyota has already existed in the 1 position of car collection.