import { _decorator, Button, Component, director, Node, Sprite, SpriteFrame, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('selectLevel')
export class selectLevel extends Component {

    @property(Button)
    level1: Button = null;

    @property(Button)
    level2: Button = null;

    @property(Button)
    level3: Button = null;

    @property(Button)
    level4: Button = null;

    @property(Button)
    level5: Button = null;

    @property(SpriteFrame)
    level1Select: SpriteFrame = null;

    @property(SpriteFrame)
    level2Select: SpriteFrame = null;

    @property(SpriteFrame)
    level3Select: SpriteFrame = null;

    @property(SpriteFrame)
    level4Select: SpriteFrame = null;

    @property(SpriteFrame)
    level5Select: SpriteFrame = null;

    @property(Button)
    startGameButton: Button = null;

    // 当前选择的关卡
    curLevel: number = 1;
    // 上一个选择的关卡
    lastLevel: number = 1;

    // 显示已解锁的关卡
    start() {
        this.startGameButton.interactable = false;
        // 获取当前已解锁的关卡
        let unlockedLevelsList = sys.localStorage.getItem('game020-unlockedLevels')
        if (unlockedLevelsList === null) {

            // 如果没有获取到关卡缓存，说明玩家第一次进入游戏，则保存初始默认关卡
            unlockedLevelsList = ['1'];
            sys.localStorage.setItem('game020-unlockedLevels', JSON.stringify(unlockedLevelsList))
        }
        console.log('unlockedLevelsList:' , unlockedLevelsList)

        // 根据包含的解锁等级来设置各个等级的可交互状态
        if (this.level1 && this.level2 && this.level3 && this.level4 && this.level5) {
            if (unlockedLevelsList.includes('5')) {
                this.level2.interactable = true;
                this.level3.interactable = true;
                this.level4.interactable = true;
                this.level5.interactable = true;
            } else if (unlockedLevelsList.includes('4')) {
                this.level2.interactable = true;
                this.level3.interactable = true;
                this.level4.interactable = true;
            } else if (unlockedLevelsList.includes('3')) {
                this.level2.interactable = true;
                this.level3.interactable = true;
            } else if (unlockedLevelsList.includes('2')) {
                this.level2.interactable = true;
            } 
        }
    }

    // 关卡按钮的点击事件
    level01OnclickEvent() {
        // 将当前选择关卡设置为上一选择关卡
        this.lastLevel = this.curLevel
        // 将当前关卡设置为玩家选择关卡
        this.curLevel = 1;
        // 根据 上一选择关卡 获取对应的关卡按钮
        let targetLevel = director.getScene().getChildByPath(`Canvas/level1-5/level${this.lastLevel}`)
        // 设置上一个选择的关卡按钮的默认样式
        targetLevel.getComponent(Button).normalSprite = targetLevel.getComponent(Button).pressedSprite
        // 设置玩家选择的关卡的按钮
        this.level1.normalSprite = this.level1Select
        this.startGameButton.interactable = true
    }

    level02OnclickEvent() {
        this.lastLevel = this.curLevel
        this.curLevel = 2;
        let targetLevel = director.getScene().getChildByPath(`Canvas/level1-5/level${this.lastLevel}`)
        targetLevel.getComponent(Button).normalSprite = targetLevel.getComponent(Button).pressedSprite
        this.level2.normalSprite = this.level2Select

        this.startGameButton.interactable = true
    }

    level03OnclickEvent() {
        this.lastLevel = this.curLevel
        this.curLevel = 3;
        let targetLevel = director.getScene().getChildByPath(`Canvas/level1-5/level${this.lastLevel}`)
        targetLevel.getComponent(Button).normalSprite = targetLevel.getComponent(Button).pressedSprite
        this.level3.normalSprite = this.level3Select

        this.startGameButton.interactable = true
    }

    level04OnclickEvent() {
        this.lastLevel = this.curLevel
        this.curLevel = 4;
        let targetLevel = director.getScene().getChildByPath(`Canvas/level1-5/level${this.lastLevel}`)
        targetLevel.getComponent(Button).normalSprite = targetLevel.getComponent(Button).pressedSprite
        this.level4.normalSprite = this.level4Select

        this.startGameButton.interactable = true
    }

    level05OnclickEvent() {
        this.lastLevel = this.curLevel
        this.curLevel = 5;
        let targetLevel = director.getScene().getChildByPath(`Canvas/level1-5/level${this.lastLevel}`)
        targetLevel.getComponent(Button).normalSprite = targetLevel.getComponent(Button).pressedSprite
        this.level5.normalSprite = this.level5Select

        this.startGameButton.interactable = true
    }

    enterGame() {
        director.loadScene(`game${this.curLevel}`)
        sys.localStorage.setItem('game020-curLevel', this.curLevel)

        this.startGameButton.interactable = false
    }
}

