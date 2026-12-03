class hashMap{
    constructor(){
        this.arr =[];
        
    }
      add(value) {
        this.arr.push(value)
    }
      getData(val) {
        return this.arr[val]
    }
      removetData(index,time) {
       this.arr.splice(index ,time);
    }
}
let obj = new hashMap()
obj.arr.push(10)
obj.add(20)
obj.add(30)
obj.add(40)
obj.add(50)
// obj.getData(3)

// console.log(obj.getData(3))
 obj.removetData(3,1)
console.log(obj.arr)