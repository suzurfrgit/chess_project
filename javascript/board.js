const wk = new Object({
    colour: "white",
    piece: "king",
});

const wq = new Object({
    colour: "white",
    piece: "queen",
});

const wp = new Object({
    colour: "white",
    piece: "pawn",
});

const wr = new Object({
    colour: "white",
    piece: "rook",
});


const wb = new Object({
    colour: "white",
    piece: "bishop",
});

const wn = new Object({
    colour: "white",
    piece: "knight",
});

const bk = new Object({
    colour: "black",
    piece: "king",
});

const bq = new Object({
    colour: "black",
    piece: "queen",
});

const bp = new Object({
    colour: "black",
    piece: "pawn",
});

const br = new Object({
    colour: "black",
    piece: "rook",
});


const bb = new Object({
    colour: "black",
    piece: "bishop",
});


const bn = new Object({
    colour: "black",
    piece: "knight",
});

const blank = new Object({
    piece: "blankboard",
});

const board = new Map();

board.set("a1", wr);
board.set("b1", wn);
board.set("c1", wb);
board.set("d1", wq);
board.set("e1", wk);
board.set("f1", wb);
board.set("g1", wn);
board.set("h1", wr);
board.set("a2", wp);
board.set("b2", wp);
board.set("c2", wp);
board.set("d2", wp);
board.set("e2", wp);
board.set("f2", wp);
board.set("g2", wp);
board.set("h2", wp);
board.set("a3", blank);
board.set("b3", blank);
board.set("c3", blank);
board.set("d3", blank);
board.set("e3", blank);
board.set("f3", blank);
board.set("g3", blank);
board.set("h3", blank);
board.set("a4", blank);
board.set("b4", blank);
board.set("c4", blank);
board.set("d4", blank);
board.set("e4", blank);
board.set("f4", blank);
board.set("g4", blank);
board.set("h4", blank);
board.set("a5", blank);
board.set("b5", blank);
board.set("c5", blank);
board.set("d5", blank);
board.set("e5", blank);
board.set("f5", blank);
board.set("g5", blank);
board.set("h5", blank);
board.set("a6", blank);
board.set("b6", blank);
board.set("c6", blank);
board.set("d6", blank);
board.set("e6", blank);
board.set("f6", blank);
board.set("g6", blank);
board.set("h6", blank);
board.set("a7", bp);
board.set("b7", bp);
board.set("c7", bp);
board.set("d7", bp);
board.set("e7", bp);
board.set("f7", bp);
board.set("g7", bp);
board.set("h7", bp);
board.set("a8", br);
board.set("b8", bn);
board.set("c8", bb);
board.set("d8", bq);
board.set("e8", bk);
board.set("f8", bb);
board.set("g8", bn);
board.set("h8", br);


