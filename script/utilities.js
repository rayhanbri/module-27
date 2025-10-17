function getInputValueById (id){
  const value = document.getElementById(id).value;
  const convertedValue = parseFloat(value);
  return convertedValue;
}


function getInnerTextById (id){
  const value = getElementById(id).innerText;
  const convertedValue = parseFloat(value);
  return convertedValue;
}



function setInnerTextByValueandId (id,value){
  document.getElementById('id').innerText = value;
}