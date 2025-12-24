/**
 모듛 wrapping 단계에서 아래와같이 scope감싸져서 실행됨 
 그래서 scope 안에서 네이밍이 다른 js파일의 네이밍과 같아도 충돌없이 실행 될 수 있다
 */
/*(function (exports, require, __filename, __dirname){
  const datas = require('./member.json')

  function sendMail(member){
    console.log(`이름 : ${member.name}, email : ${member.email}`);
  }
  module.exports = { sendMail}
})*/

const datas = require('./member.json')
console.log(datas.email)

function sendMail(member){
  console.log(`이름: ${member.name}, 이메일: ${member.email}`);
}

module.exports = { sendMail }
