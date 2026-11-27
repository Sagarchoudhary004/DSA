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
function printList(head) {
   let current = head;
   
   while(current != null){
    console.log(current.data);
    current = current.next
   }
}
const head = createList()
printList(head)


