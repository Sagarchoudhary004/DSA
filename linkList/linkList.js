class Node{
    constructor (data,next){
        this.data= data;
        this.next = next;


    }
}
function createList(){
    const first = new Node(10,null);
    const second = new Node(20, null);
    const third = new Node (30,null);
     
    first.next= second;
    second.next = third;
    third.next = null;

    return first

}


//print a list


function printList(head) {
   let current = head;
   
   while(current != null){
    console.log(current.data);
    current = current.next
   }
}

// find a value in the list 

function searchList(head, target){
    let current = head;
   while (current !== null) {
        if (current.data === target) {
            console.log (current.data);
            
        }

        current = current.next;
    } 
}


//find the length of the list 

function findLength(head){
    let current = head;
    let length = 0
    while(current != null){
        length++
        current= current.next
    }
   console.log("length:", length)
    
}

const head = createList()
printList(head)
searchList(head,20)
findLength(head)


