document.getElementById('cash-out').style.display = 'none';
handleToggle('transection-section','none');



document.getElementById('add').addEventListener('click',
  function(){
    // document.getElementById('add-money').style.display = 'block';
    // document.getElementById('cash-out').style.display = 'none';

    // eita laste add korchi 
    handleToggle('add-money','block');
    handleToggle('cash-out','none');
   

  }
)


document.getElementById('cash').addEventListener('click',
  function(){
    document.getElementById('add-money').style.display = 'none';
    document.getElementById('cash-out').style.display = 'block';
  }
)


document.getElementById('transection-box').addEventListener('click',function(){
  handleToggle('transection-section','block');
  handleToggle('add-money','none');
    handleToggle('cash-out','none');
})



function handleToggle (id,status){

  document.getElementById(id).style.display = status;

}
