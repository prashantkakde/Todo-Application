let rootEl=document.getElementById("root");
let userInEl=document.getElementById("userIn");
let errorMsgEl=document.getElementById("errorMsg");


function getTodoFromLocalStorage(){

    let localData=localStorage.getItem("todoList");

    if(localData ===null){

        return [];
    }
    else{
        return JSON.parse(localData);
    }
}


let todoList=getTodoFromLocalStorage();

function onStatusChange(checkBoxId,titleId){
   let myCheckbox=document.getElementById(checkBoxId);
   let myTitle=document.getElementById(titleId);

   let todoid=titleId.slice(5);

   console.log(todoid + "recovered from:" + titleId);


   if(myCheckbox.checked){
     myTitle.style.textDecoration="line-through";
   }
   else{
     myTitle.style.textDecoration="none";
   }

   for(each of todoList){
      if(each.id==todoid){
        if(each.isChecked){
            each.isChecked=false;
        }
        else{
            each.isChecked=true;
        }
      }
   }
console.log(todoList);
}

function onDeleteTodo(todoId){
    let myTodo = document.getElementById(todoId);
    rootEl.removeChild(myTodo);
    let deleteId = todoId.slice(4);

    todoList = todoList.filter(function(each){
        return each.id != deleteId;
    });

   localStorage.setItem("todoList", JSON.stringify(todoList));

    console.log(todoList);
}



function createAndAppendTodo(todo){

    let checkBoxId="checkbox" +todo.id;
    let titleId="title"+todo.id;
    let todoId="todo"+todo.id;

    let listItem=document.createElement("li");
    listItem.classList.add("list-item-cont");
    listItem.id=todoId;
    rootEl.appendChild(listItem);

    let checkBoxEl=document.createElement("input");
    checkBoxEl.type="checkbox";
    checkBoxEl.id=checkBoxId;
     if(todo.isChecked){
        checkBoxEl.checked=true;
    }
    checkBoxEl.onclick=function(){
        onStatusChange(checkBoxId,titleId);
    }
    listItem.appendChild(checkBoxEl);

    let labelEl=document.createElement("label");
    labelEl.classList.add("label-cont","shadow");
    labelEl.htmlFor=checkBoxId;
    listItem.appendChild(labelEl);

    let titleEl=document.createElement("h4");
    titleEl.textContent=todo.title;
    titleEl.id=titleId;
    if(todo.isChecked){
        titleEl.style.textDecorationLine="line-through";
    }
    labelEl.appendChild(titleEl);


    let dltBtn= document.createElement("button");
    dltBtn.classList.add("dlt-btn");
    dltBtn.onclick = function(){
        onDeleteTodo(todoId); 
    }
    labelEl.appendChild(dltBtn);

    // <i class="fa-solid fa-trash"></i>

    let dltIcon=document.createElement("i");
    dltIcon.classList.add("fa-solid" ,"fa-trash");
    dltBtn.appendChild(dltIcon);

}
for (each of todoList){
    createAndAppendTodo(each);   
}

function onAddTodo(){
    let userVal=userInEl.value ;
    
     
    if(userVal===""){
        errorMsgEl.textContent="Please provide valid input";
        return;
    }
    else{
         errorMsgEl.textContent = "";


    let isDuplicate = todoList.some(function(each){
        return each.title.toLowerCase() === userVal.toLowerCase();
    });

    if(isDuplicate){
        errorMsgEl.textContent = "Todo already exists!";
        return;
    }
   

      let newTodo={
        id:todoList.length+1,
        title:userVal,
        isChecked:false
      }
  
      todoList.push(newTodo);
      createAndAppendTodo(newTodo);

      console.log(todoList);
    }

    userInEl.value="";
}

function onSaveTodoList(){
    let stringifyTodoList=JSON.stringify(todoList);

    localStorage.setItem("todoList",stringifyTodoList);
}

function onDeleteTodoList(){
    localStorage.removeItem("todoList");
    todoList = [];
    rootEl.innerHTML = "";
}