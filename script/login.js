// alert();
// eita diye add hoiche kina thik thak motho eita check kora hoi

document.getElementById('login-btn').addEventListener('click',
  function(event){
    event.preventDefault();
    // etar je default behaviour ta ache ota k  amra palte dichi
    const accountNumber = document.getElementById('account-number').value;
    const pin = document.getElementById('pin').value;
    const convertedPin = parseInt(pin);
    if(accountNumber.length === 11){
      // console.log(typeof pin);
        // মাঝে মধ্যে কোড ঠিক থাকা সত্তবেও কাজ না করলে তখব টাইপ অফ টা চেক করে  দেখ
     if(convertedPin === 1234){
       window.location.href = './main.html'
      //  এইটা  দিয়ে বলতে চাচ্ছি তুমি নতুন পেজে চলে যাও
     
     }

     else{
      alert('pin e somossa')
     }
    }
    else{
     alert('put valid number')
    }


    
  })