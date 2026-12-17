document.getElementById("btn").onclick = () =>
  document.getElementById("box").classList.toggle("grown");
let wrapperExpanded = false;
document.getElementById("wrapper-btn").onclick = () => {
  const wrapper = document.getElementById("wrapper");
  wrapperExpanded = !wrapperExpanded;
  wrapper.style.height = wrapperExpanded ? "800px" : "900px";
  const wrapper1 = document.getElementById("wrapper-div");
  wrapper1.style.height = wrapperExpanded ? "100px" : "200px";

};