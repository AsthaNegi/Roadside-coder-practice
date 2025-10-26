document.addEventListener("DOMContentLoaded",()=>{
  const todoForm = document.querySelector(".to-do-form");
  const todoInput = document.querySelector(".to-do-input");
  const todoSubmit = document.querySelector(".to-do-submit");
  const todoList = document.querySelector("ul.to-do-list");

  let editMode = false;
  let editItem = null;

  
   
   todoForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    // stopping form rendering 

    const todoText = todoInput.value.trim();

    if(todoText!=""){
        if(editMode){
            // editItem.firstChild.textContent = todoText;
            editItem.querySelector("span").textContent = todoText;

            todoSubmit.innerText = "Add To Do";
            editMode = false;
            editItem = null ;           
        }else{
            // add task 
        addToDoItem(todoText);
        todoInput.value="";

        }
    } 
    else{
        alert("Enter some task ");
    }

   });
   //todoForm 

   todoList.addEventListener("click",function(e){

    const target = e.target;

    if(target.tagName === "BUTTON"){
        const todoItem = target.parentNode;
        if(target.innerText==="Remove"){
            todoItem.remove(); //delete Item 
        }else if(target.innerText==="Edit"){
              editMode = true;
              editItem= todoItem;
              todoSubmit.innerText = "Edit ToDo"
              todoInput.value = todoItem.firstChild.textContent;
              todoInput.focus();
        }
    }



   });



   // add Item function 
   function addToDoItem(todoText){
   const todoItem = document.createElement("li");
   const editButton= document.createElement("button");
   const removeButton = document.createElement("button");
   
  
   todoItem.innerHTML= `<span>${todoText}</span>`;
   editButton.innerText = `Edit`;
   removeButton.innerText =`Remove`;

   todoItem.appendChild(editButton);
   todoItem.appendChild(removeButton);
   
   todoList.appendChild(todoItem);
}

});



