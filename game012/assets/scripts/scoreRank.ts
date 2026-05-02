import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('scoreRank')
export class scoreRank extends Component {

    @property(Label)
    rank1: Label = null; 

    @property(Label)
    rank2: Label = null; 

    @property(Label)
    rank3: Label = null; 

    start() {
        let scoreList = sys.localStorage.getItem('game012-scoreList')
        scoreList = JSON.parse(scoreList)
        this.rank1.string = scoreList[0].toString() 
        this.rank2.string = scoreList[1].toString() 
        this.rank3.string = scoreList[2].toString() 
    }

    update(deltaTime: number) {
        
    }
}


