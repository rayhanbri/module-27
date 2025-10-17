document.getElementById('add-btn').addEventListener('click',
    function (event) {
        event.preventDefault();
        const amount = document.getElementById('amount').value;
        const convertedAmount = parseFloat(amount);
        const pin = document.getElementById('pin').value;
        const convertedPin = parseInt(pin);
        const mainBalance = document.getElementById('main-balance').innerText;
        const convertedMainBalance = parseFloat(mainBalance);

        //   eita  transection history er jonno
        const accountNumber = document.getElementById('account-number').value;
        const selectBank = document.getElementById('allbank').value;
        console.log(selectBank)

        // eita sobar laste add kocrchi 
        if (amount < 0) {
            alert('give positive number')
            return;
        }


        if (convertedPin === 1234) {
            const sum = convertedMainBalance + convertedAmount;
            document.getElementById('main-balance').innerText = sum;

            // eita laste utility function diye banacci
            //     setInnerTextByValueandId ('main-balance',sum)


            // eita  transection history er jonno banacci
            const container = document.getElementById('transection-history');

            //    const p = document.createElement('p');
            //    p.innerText = `
            //    added ${amount} from ${accountNumber} acount
            //    `
            //    container.appendChild(p);

            // eita arekto advanced 


            const div = document.createElement('div')
            div.classList.add('bg-red-500')
            div.innerHTML = `
                   <h1 class="text-blue-800">Added Money from ${selectBank}</h1>
                    <h3>${amount}</h3>
                    <p>account-number : ${accountNumber}</p>
      

                   `

            container.appendChild(div);



        }
        else {
            alert('correct  your pin');
        }
    })






// utilily function add kore short  cut e kaj korchi

// document.getElementById ('add-btn')
// .addEventListener('click',function(event){
//     event.preventDefault();
//    const amount = getInputValueById('amount');
//    const pin = getInputValueById ('pin');
//    console.log(amount,pin)
// })