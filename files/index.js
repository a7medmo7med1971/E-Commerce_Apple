

// // let 
// // the_Titile="Elzero",
// // des="Elzero Web School",
// // date="25/10";

// // document.write(`
// //     <div>
// // <h3>hello ${the_Titile}</h3>
// // <p>${des}</p>
// // <span>${date}</span>
// // </div>

// // `)

// // document.write(`
// //     <div>
// // <h3>${the_Titile}</h3>
// // <p>${des}</p>
// // <span>${date}</span>
// // </div>

// // `)

// // document.write(`
// //     <div>
// // <h3>${the_Titile}</h3>
// // <p>${des}</p>
// // <span>${date}</span>
// // </div>

// // `)

// // document.write(`
// //     <div>
// // <h3>${the_Titile}</h3>
// // <p>${des}</p>
// // <span>${date}</span>
// // </div>

// // `)
// // let number_One ="10",number_Two ="20";
// //     console.log(typeof 10);
// //     console.log(typeof 20);
// //     console.log( number_One,);
// //     console.log(number_Two,);
// //     console.log(typeof "ahmed");

// // var test ="1020";
// // console.log(test);

// // console.log(`${test}`)
// // console.log(`${number_One}`)
// // console.log(`${number_Two}`)

// // console.log(typeof["elzero.innerHTML"]); // object
// // console.log(typeof["elzero"]); // object
// // let result = "I'm In\n\\\nLove \\ \"\"\" '''\n++ With ++\n\\\"\"\"\\\"\"\n\"\"JavaScript\"\"``";
// // console.log(result);
// // console.log


// // let a = 21;
// // let b = 20;

// // console.log( "_" + a + "_" + a + b + "_" + a + b + "_" + a + b + "_" + b + "_"); // _21_2021_2021_2021_20_

// // console.log(Number("100"));


// // let o =100;
// //    o+=50;
// //    o+=200;
// //    o-=25;
// //    console.log(o);

// /*
//   Challenge 1
// */
// ///////////////////////////////////////////////////////////////////////////////////////////////////////
// // let a = 10;
// // let b = "20";
// // let c = 80;

// // console.log(++a + +b++ + +c++ - +a++);
// // console.log(++a + -b + +c++ - -a++ + +a);

// /*
//   [-b] [+]
//   [-b]
//   - Value:-20
//   - Explain:[-]-- unary negative
//   [+]
//   - Explain:concatenate
// */
// /*
//   [+c++] [+]
//   [+c++]
//   - Value:80
//   - Explain:[+]-- unary plus//post increment
//   [+]
//   - Explain:concatenate
// */
// /*
//   [-a++] [+]
//   [-a++]
//   - Value:-10
//   - Explain:[-]-- unary negative///post increment
//   [+]
//   - Explain:concatenate
// */
// /*
//   [+a] [+]
//   [+a]
//   - Value:10
//   - Explain:unary plus
//   [+]
//   - Explain:concatenate
// */
// /////////////////////////////////////////////////////////
// // console.log(--c + +b + --a * +b++ - +b * a + --a - +true);
// //   [--c] [+]
// //   [--c]
// //   - Value:79
// //   - Explain:predecrement
// //   [+]
// //   - Explain:concatenate

// //   [+b] [+]
// //   [+b]
// //   - Value:20
// //   - Explain:unaryplus
// //   [+]
// //   - Explain:concatenate

// //   [--a] [*]
// //   [--a]
// //   - Value:9
// //   - Explain:predecrement
// //   [*]
// //   - Explain:ضرب



// //////////////////////////////////////////////////////
// /*
//   [++a] [+]
//   [++a]
//   - Value:13
//   - Explain:pre increment
//   [+]
//   - Explain:concatenate
// */
// /*
//   [+b++] [+]
//   [+b++]
//   - Value:22
//   - Explain: post increment /قبليها unrry plus عشان يحول ال string لي Number
//   [+]
//   - Explain:concatenate
// */

// /*
//   [+c++] [+]
//   [+c++]
//   - Value:80
//   - Explain:post increment
//   [+]
//   - Explain:unary plus
//   [-]
//     Explain: concatenate
// */
// /*
//   [+a++] 
//   [+a++]
//   - Value:10
//   - Explain: post incerment
//   [+]
//   - Explain:unary plus
// */
// /*


// /*
//   Challenge 2
// */

// let d = "-100";
// let e = "20";
// let f = 30;
// let g = true;

// // Only Use Variables Value
// // Do Not Use Variable Twice

// console.log(((-d) * +e)); // 2000
// console.log(d+2 *e+f+3*g); // 173

// // (-d) + +e + (f * g)
// let d = "-100";
// let e = "20";
// let f = 30;
// let g = true;

// // الحل للوصول إلى الناتج 173
// // let result = (f * 2) + (+d) + (+e) + g;

// console.log(parseInt(d) + parseInt(e) + f);
//     console.log(isNaN("ahmed"));
/*
  Number Challenge
*/
console.log((Number.MIN_SAFE_INTEGER)); // 9007199254740991
console.log((Number.MAX_SAFE_INTEGER)); // 16
console.log(Number.MAX_SAFE_INTEGER.toString().length);

let myVar = "100.56789 Views";

console.log(Number.parseInt(myVar)); // 100
console.log(Number(parseFloat(myVar).toFixed(2))); 




var data = JSON.parse(window.localStorage.apps_storage);   
var targetPage = '/Workflows/';
var tenant='all_apps';
var workflowName ='application_data_base';
var nodeId ='list_1';
var id='1234';
var sessionId=data["sessionId"];
var windowOptions1 = "resizable=no,scrollbars=no,status=yes";

const url = `../Workflows/?workflow=${workflowName}&lang=en-US&sessionid=${sessionId}&tenant=${tenant}&nodeId=${nodeId}${id ? `&id=${id}` : ''}`;
const workflowWindow = window.open(url, '_self', windowOptions1 || 'width=700,height=600');