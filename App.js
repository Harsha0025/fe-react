// const heading = React.createElement("h1", { id:"heading"}, "Hello Reactttttt!");

const parent = React.createElement("div", {id:"parent"},
    [React.createElement("div", {id:"child"},
        [React.createElement("h1", { id:"heading1"}, "Hello Reactttttt!"),
        React.createElement("h2", { id:"heading2"}, "Hello Reactttttt!")
        ]),
        React.createElement("div", {id:"child2"}, 
        [React.createElement("h1", { id:"heading3"}, "Hello Reactttttt!"),
        React.createElement("h2", { id:"heading4"}, "Hello Reactttttt!")
        ])]);
        
        const root = ReactDOM.createRoot(document.getElementById("root"));

        root.render(parent);