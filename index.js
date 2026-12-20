const bg = document.getElementById("bg")
const inp = document.getElementById ('inp');
const res = document.getElementById ('res');

bg.addEventListener("click",()=>
    try{
    let theRes=transformString(inp.value);
    res.innerHTML = theRes;
    }catch(e){res.innerHTML = e.message}
  )

const pairMap = new Map([
  ["a", "b"], ["b", "a"],
  ["c", "d"], ["d", "c"],
  ["e", "f"], ["f", "e"],
  ["g", "h"], ["h", "g"],
  ["i", "j"], ["j", "i"],
  ["k", "l"], ["l", "k"],
  ["m", "n"], ["n", "m"],
  ["o", "p"], ["p", "o"],
  ["q", "r"], ["r", "q"],
  ["s", "t"], ["t", "s"],
  ["u", "v"], ["v", "u"],
  ["w", "x"], ["x", "w"],
  ["y", "z"], ["z", "y"],
]);

function transformString(str) {
  return str
    .split(/(?=[A-Z])/)
    .map((part) =>
      part
        .split("")
        .reverse()
        .join("")
        .replace(/[a-z]/gi, (ch) => {
          const mapped = pairMap.get(ch.toLowerCase());
          if (!mapped) return ch;
          return ch === ch.toUpperCase() ? mapped.toUpperCase() : mapped;
        })
    )
    .join("");
}
