/* Без точки в конце последнего предложения в текстах сайта (сокращения вроде «г.» и многоточия не трогаем, единицы км, м, кг — без точки) */
(function(){var R,U=/(\d[\s ]*(?:км|кг|см|мм|м))\.(\s*)$/;try{R=new RegExp('(?<![.…]|(?:^|[\\s(«"])[А-Яа-яЁёA-Za-z]{1,2})\\.(\\s*)$')}catch(e){return}
var S='p,li,h1,h2,h3,h4,h5,h6,td,figcaption,label,span,div,small,strong,b';
function f(el){var n=el.lastChild;while(n&&n.nodeType===3&&!/\S/.test(n.nodeValue))n=n.previousSibling;if(!n||n.nodeType!==3)return;var v=n.nodeValue,w=v.replace(U,'$1$2');if(R.test(w))w=w.replace(R,'$1');if(w!==v)n.nodeValue=w}
function g(r){if(r.nodeType===3){r.parentNode&&r.parentNode.matches&&r.parentNode.matches(S)&&f(r.parentNode);return}if(r.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(r.tagName))return;if(r.matches(S))f(r);var a=r.querySelectorAll(S);for(var i=0;i<a.length;i++)f(a[i])}
function all(){g(document.body)}
if(document.body)all();else document.addEventListener('DOMContentLoaded',all);
new MutationObserver(function(m){for(var i=0;i<m.length;i++){var x=m[i];if(x.type==='characterData'){g(x.target)}else{for(var j=0;j<x.addedNodes.length;j++)g(x.addedNodes[j]);if(x.target.nodeType===1&&x.target.matches(S))f(x.target)}}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
