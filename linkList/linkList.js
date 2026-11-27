class Node {
  constructor(data, next) {
    this.data = data;
    this.next = next;
  }
}
function createList() {
  const first = new Node(10, null);
  const second = new Node(20, null);
  const third = new Node(30, null);

  first.next = second;
  second.next = third;
  third.next = null;

  return first;
}

//print a list

function printList(head) {
  let current = head;

  while (current != null) {
    console.log(current.data);
    current = current.next;
  }
}

// find a value in the list

function searchList(head, target) {
  let current = head;
  while (current !== null) {
    if (current.data === target) {
      console.log(current.data);
    }

    current = current.next;
  }
}

//find the length of the list

function findLength(head) {
  let current = head;
  let length = 0;
  while (current != null) {
    length++;
    current = current.next;
  }
  console.log("length:", length);
}

// add a number in starting

function insertAtBeginning(head, data) {
  const add = new Node(data, head);
  head = add;
  return head;
}
// add a number in last

function insertAtEnd(head, data) {
  let current = head;
  while (current != null) {
    if (current.next == null) {
      const end = new Node(data, null);
      current.next = end;
      break;
    }
    current = current.next;
  }
  return head;
}

// insert in the middel of the list

function insertAfter(head, target, data) {
  let current = head;
  while (current != null) {
    if (current.data == target) {
      const add = new Node(data, current.next);
      current.next = add;
    }
    current = current.next;
  }
  return head;
}

let head = createList();
printList(head);
searchList(head, 20);
findLength(head);
head = insertAtBeginning(head, 5);
head = insertAtEnd(head, 40);
head = insertAfter(head, 20, 25);

printList(head);
