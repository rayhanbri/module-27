document.getElementById('cash-btn').addEventListener('click',
  function(event){
    event.preventDefault();
    const  amount = document.getElementById('cashAmount').value
    const convertedAmount = parseInt(amount);
    const mainBalance =  document.getElementById('main-balance').innerText
   
    const convertedMainBalance = parseInt(mainBalance)
    const pin = document.getElementById('cash-pin').value
    const convertedPin = parseInt(pin);

    //   eita  transection history er jonno
    const accountNumber = document.getElementById('account-number').value;
    

    if(convertedAmount > convertedMainBalance){
      alert('invalid amount');
      return;
    }
    
  if( convertedPin === 1234){
      const sum = convertedMainBalance - convertedAmount;
      document.getElementById('main-balance').innerText = sum;


        // eita  transection history er jonno banacci
        const  container = document.getElementById('transection-history');

       const p = document.createElement('p');
       p.innerText = `
       cashout ${amount} from ${accountNumber} acount
       `
       container.appendChild(p);

  }
  else{
    alert('correct your pin')
  }
    
  }
)