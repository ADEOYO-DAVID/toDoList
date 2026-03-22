const form = document.getElementById('toDoForm');
const input = document.getElementById('toDoInput');
const list = document.getElementById('toDoList');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const text = input.value;

    if(text === ""){
        alert("Place enter a task");
        return;
    }
    const li = document.createElement('li');

    li.textContent = text;
    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "delete";
    deleteBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteBtn);

    list.appendChild(li);

    setTimeout(() => {
        list.scrollTop = list.scrollHeight;
    }, 0);
    input.value = "";
});

console.log(list.scrollHeight);
console.log(list.clientHeight);