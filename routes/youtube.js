
const express = require('express');
const router = express.Router();    // 함수의 괄호가 아니라 생성자 함수( 객체 괄호 )

router.get('/', function (req, res, next){
  res.send('youtube');
});


// 가장인기있는동영상
// -> http://localhost:3000/youtube/youtube1
router.get('/youtube1', function (req, res, next){
  res.render('index', {title: '인기동영상', pageName: 'pages/youtube/youtube1.ejs'});
});

// 동영상검색
// -> http://localhost:3000/youtube/youtube2
router.get('/youtube2', function (req, res, next){
  res.render('index', {title: '영상검색', pageName: 'pages/youtube/youtube2.ejs'});
});

// 쇼츠
// -> http://localhost:3000/youtube/youtube3
router.get('/youtube3', function (req, res, next){
  res.render('index', {title: '쇼츠검색', pageName: 'pages/youtube/youtube3.ejs'});
});

module.exports = router;