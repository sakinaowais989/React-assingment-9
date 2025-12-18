import {useState} from "react";
function TextInput(){
const[text,setText] = useState("");
const[displayText,setDisplayText] = useState("");
const[loading,setLoading] = useState(false);

const handleClick= () =>{
  if(!text.trim()){
    setDisplayText("please type somthing!");
    return;
  }
    setLoading (true);
        setDisplayText("");
setTimeout(() => {
      setLoading(false);
      setDisplayText(`You typed: ${text}`);
    }, 1500);
  };
  
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Enter Something</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
        style={{ padding: "5px", marginRight: "10px" }}
      />
      <button onClick={handleClick} style={{ padding: "5px 10px" }}>
        Submit
      </button>

      <div style={{ marginTop: "20px", color: "blue" }}>
        {loading && "Loading..."}
      </div>
      <div style={{ marginTop: "10px", fontWeight: "bold", color: "green" }}>
        {displayText}
      </div>
    </div>
  );
}

export default TextInput;