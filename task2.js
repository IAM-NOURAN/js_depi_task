let arr =[];
var x;
let reapeat;

function even(arr){
    for (let i = 0; i < size; i++) {
        if(arr[i]%2==0)
            return arr[i];
    }
}


do{
    let size = window.prompt(`Enter the size of your array:`);
    if(!Number(size)){
        do {size = window.prompt(`Enter A valid size for your array!:`);}
        while(!Number(size))
    }

    if(Number(size)){

        for (let i = 0; i < size; i++) {
            arr[i]= window.prompt(`Enter your ${i+1} value:`);
            if(!Number(arr[i])){
                do {arr[i] = window.prompt(`Enter only numbers:`);}
                while(!Number(arr[i]))
        }
    }
}
    let validation = true;
    do{let option= window.prompt(`Please enter your option(a-h):`);
    
    if(option=='a'){
        alert(`Your array is ${arr}`)
    reapeat = window.confirm(`You want to try again?`)
    }
    else if(option=='b'){
        alert(`Your array is ${arr.sort((x,y)=>(x-y))}`)
        reapeat = window.confirm(`You want to try again?`)

    }
    else if(option=='c'){
        alert(`Your array is ${arr.sort((x,y)=>(y-x))}`)
        reapeat = window.confirm(`You want to try again?`)

    }
    else if(option=='d'){
        alert(`Your array is ${arr.reverse()}`)
        reapeat = window.confirm(`You want to try again?`)

    }
    else if(option=='e'){
            if(arr.filter(even).length==0){alert(`your array doesn't contain any even numbers!`)}
            else{alert(`Your array is ${arr.filter(even)}`)}
            reapeat =window.confirm(`You want to try again?`)

    }
    else if(option=='f'){
        x= window.prompt(`enter your divisor:`)
        if(arr.filter(num=>num%x==0).length==0){alert(`there is no number divisable by ${x} in your array!`)}
        else {alert(`Your result is ${arr.filter(num=>num%x==0)}`)}
        reapeat =window.confirm(`You want to try again?`)

    }
    else if(option=='g'){
        alert(`Your array is ${arr.map(num=>num-(num*(30/100)))}`)
        reapeat =window.confirm(`You want to try again?`)

    }
    else if(option=='h'){
        alert(`Your result is ${arr.join('***')}`)
        reapeat = window.confirm(`You want to try again?`)
    }
    else{
        validation=false;
    }}
    while(validation==false)
}
while( reapeat == true);