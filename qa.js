(function(){
document.querySelectorAll(".minitest-block").forEach(function(block){
  var qs=[].slice.call(block.querySelectorAll(".q4,.minitest"));
  function done(){return qs.filter(function(q){return q.getAttribute("data-answered")==="true"}).length}
  function check(){
    if(done()!==qs.length)return;
    var ok=qs.filter(function(q){return q.querySelector(".correct.selected")}).length;
    var r=block.querySelector(".mt-block-result");
    if(r){r.innerHTML="🎯 "+qs.length+"問中 <span>"+ok+"</span> 問 正解！"+(ok===qs.length?" 🎉 全問正解！":"");r.style.display="block"}
    var b=block.querySelector(".mt-block-reset");if(b)b.style.display="inline-block";
    prog();
  }
  qs.forEach(function(q){
    var cs=q.querySelectorAll(".q4-c,.mt-c"),cor=q.getAttribute("data-correct");
    cs.forEach(function(c){c.addEventListener("click",function(){
      if(q.getAttribute("data-answered")==="true")return;
      q.setAttribute("data-answered","true");
      cs.forEach(function(x){if(x.getAttribute("data-v")===cor)x.classList.add("correct")});
      if(c.getAttribute("data-v")!==cor)c.classList.add("wrong");
      c.classList.add("selected");
      var e=q.querySelector(".q4-exp,.mt-exp");if(e)e.classList.add("show");
      check();prog();
    })})
  });
  var rb=block.querySelector(".mt-block-reset");
  if(rb)rb.addEventListener("click",function(){
    qs.forEach(function(q){q.removeAttribute("data-answered");q.querySelectorAll(".q4-c,.mt-c").forEach(function(c){c.classList.remove("selected","correct","wrong")});var e=q.querySelector(".q4-exp,.mt-exp");if(e)e.classList.remove("show")});
    var r=block.querySelector(".mt-block-result");if(r)r.style.display="none";rb.style.display="none";prog();
  });
});
function prog(){var all=document.querySelectorAll(".q4,.minitest"),d=document.querySelectorAll("[data-answered=true]").length,p=document.getElementById("pbar");if(p&&all.length)p.style.width=(d/all.length*100)+"%"}
})();