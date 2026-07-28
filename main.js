const doch = [];

function render(){
   let gethtml = '';
   
   for(let i = 0; i < doch.length; i++){
      const listed = doch[i];
      const html = `<p class= "newp"> ${listed} </p> <button onclick = " doch.splice(${i}, 1); render();" class="delete">Delete</button></br>`;
      
      gethtml += html;
   }

   document.querySelector('.showList').innerHTML = gethtml;
}

function todo(){
   const popbes = document.querySelector('#popch');
   
   const inputUser = document.querySelector('.inputArea');
   doch.push(inputUser.value);
   
   if(inputUser.value !== ''){
      popbes.hidePopover();
      inputUser.value ='';
   }
   
   render();
}