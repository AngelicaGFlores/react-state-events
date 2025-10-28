import { useState } from "react";

function Todos() {
    const [text, setText] = useState('');

    return (
        <div>
            <h2>Todos Mini App</h2>

            <input type="text"
                value={text}
                onChange={(event) => setText(event.target.value)}
            />


            <div>
                {Todos.map(todo)}
            </div>
        </div>
    )
}

export default Todos;