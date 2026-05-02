import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('backController')
export class backController extends Component {

    backView() {
        // sys.localStorage.removeItem("goldCoinsNum");

        // 获取本地存储的最高分
        let highScore = sys.localStorage.getItem("highScore");
        let goldCoinsNum = sys.localStorage.getItem('goldCoinsNum');
        // console.log(goldCoinsNum);

        // 切换到场景后改变label值
        director.loadScene('main menu', ()=> {
            let HighScoreNum = director.getScene().getChildByPath('Canvas/scoreRecode/HighScoreNum');
            let GoldCoinNum = director.getScene().getChildByPath('Canvas/allGoldenCoins/GoldCoinNum');
            console.log('huoqu', GoldCoinNum);

            HighScoreNum.getComponent(Label).string = highScore + '';
            GoldCoinNum.getComponent(Label).string = goldCoinsNum;
        });
    }

    update(deltaTime: number) {
        
    }
}


