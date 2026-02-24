export class Hero {
    constructor(name, xp, wins, losses) {
        this.name = name;
        this.xp = xp;
        this.wins = wins;
        this.losses = losses;
    }

    getBalance() {
        return this.wins - this.losses;
    }
}