import { _decorator, Button, Component, director, Label, Node, ProgressBar, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('attributesManager')
export class attributesManager extends Component {

    attackLevel3Cost: string = '2000';
    attackLevel4Cost: string = '6000';
    attackLevel5Cost: string = '10000';

    hpLevel3Cost: string = '1000';
    hpLevel4Cost: string = '3000';
    hpLevel5Cost: string = '8000';

    // 当前的金币和钻石余额
    curGoldNum: number = 0;
    curDiamond: number = 0;

    // 英雄的攻击力和血量
    curAp: number = 40;
    curHp: number = 40;

    // 当前攻击力和血量的进度条
    curAttackPoint: Node = null;
    curHealthPoint: Node = null;

    // 当前攻击力和血量的升级槽
    attackLevel3: Node = null;
    attackLevel4: Node = null;
    attackLevel5: Node = null;

    hpLevel3: Node = null;
    hpLevel4: Node = null;
    hpLevel5: Node = null;

    // 显示攻击力和血量的容器
    goldContainer: Node = null;
    diamondContainer: Node = null;

    // 提升攻击力和血量属性的按钮
    addAttackLevel: Node = null;
    addHpLevel: Node = null;

    buySuccessPopup: Node = null;
    buyFailPopup: Node = null;
    buyFailPopup2: Node = null;

    onLoad() {
        // sys.localStorage.removeItem('mph002-currentAp')
        // sys.localStorage.removeItem('mph002-currentHp')
        // sys.localStorage.removeItem('mph002_goldNumber')
        // sys.localStorage.removeItem('mph002_diamondNumber')

        // 获取当前金币个钻石余额
        this.curGoldNum = sys.localStorage.getItem('mph002_goldNumber')
        this.curDiamond = sys.localStorage.getItem('mph002_diamondNumber')

        // 获取当前攻击力等级和血量等级
        this.curAp = parseInt(sys.localStorage.getItem('mph002-currentAp'))
        this.curHp = parseInt(sys.localStorage.getItem('mph002-currentHp'))

        // 如果没有这些属性, 则置零
        if (this.curGoldNum === null) {
            this.curGoldNum = 0
        }
        if (this.curDiamond === null) {
            this.curDiamond = 0
        }
        if (isNaN(this.curAp)) {
            this.curAp = 40
            sys.localStorage.setItem('mph002-currentAp', 40)
        }
        if (isNaN(this.curHp)) {
            this.curHp = 40
            sys.localStorage.setItem('mph002-currentHp', 40)
        }

        // 获取金币和钻石容器组件
        this.goldContainer = director.getScene().getChildByPath('Canvas/goldContainer/Label')
        this.diamondContainer = director.getScene().getChildByPath('Canvas/diamondContainer/Label')

        // 填入玩家的金币余额
        if (this.goldContainer && this.diamondContainer) {
            this.goldContainer.getComponent(Label).string = this.curGoldNum.toString()
            this.diamondContainer.getComponent(Label).string = this.curDiamond.toString()
        }

        // 根据的玩家的属性等级设置等级的显示
        this.attackLevel3 = director.getScene().getChildByPath('Canvas/attackIcon/level1-5/level3/level1-1')
        this.attackLevel4 = director.getScene().getChildByPath('Canvas/attackIcon/level1-5/level4/level1-1')
        this.attackLevel5 = director.getScene().getChildByPath('Canvas/attackIcon/level1-5/level5/level1-1')

        this.addAttackLevel = director.getScene().getChildByPath('Canvas/attackIcon/addLevel/Label')

        if (this.curAp === 40) {
            this.addAttackLevel.getComponent(Label).string = this.attackLevel3Cost
        } else if (this.curAp === 60) {
            this.attackLevel3.active = true;
            this.addAttackLevel.getComponent(Label).string = this.attackLevel4Cost
        } else if (this.curAp === 80) {
            this.attackLevel3.active = true;
            this.attackLevel4.active = true;
            this.addAttackLevel.getComponent(Label).string = this.attackLevel5Cost
        } else if (this.curAp === 100) {
            this.attackLevel3.active = true;
            this.attackLevel4.active = true;
            this.attackLevel5.active = true;
            this.addAttackLevel.getComponent(Label).string = '滿級'
        }

        this.hpLevel3 = director.getScene().getChildByPath('Canvas/hpIcon/level1-5/level3/level1-1')
        this.hpLevel4 = director.getScene().getChildByPath('Canvas/hpIcon/level1-5/level4/level1-1')
        this.hpLevel5 = director.getScene().getChildByPath('Canvas/hpIcon/level1-5/level5/level1-1')

        this.addHpLevel = director.getScene().getChildByPath('Canvas/hpIcon/addLevel/Label')

        if (this.curHp === 40) {
            this.addHpLevel.getComponent(Label).string = this.hpLevel3Cost
        } else if (this.curHp === 60) {
            this.hpLevel3.active = true;
            this.addHpLevel.getComponent(Label).string = this.hpLevel4Cost
        } else if (this.curHp === 80) {
            this.hpLevel3.active = true;
            this.hpLevel4.active = true;
            this.addHpLevel.getComponent(Label).string = this.hpLevel5Cost
        } else if (this.curHp === 100) {
            this.hpLevel3.active = true;
            this.hpLevel4.active = true;
            this.hpLevel5.active = true;
            this.addHpLevel.getComponent(Label).string = '滿級'
        }

        this.curAttackPoint = director.getScene().getChildByPath('Canvas/curAttackPoint/ProgressBar')
        this.curHealthPoint = director.getScene().getChildByPath('Canvas/curHealthPoint/ProgressBar')
        if (this.curAttackPoint && this.curHealthPoint) {
            this.curAttackPoint.getComponent(ProgressBar).progress = this.curAp / 100
            this.curHealthPoint.getComponent(ProgressBar).progress = this.curHp / 100
        }

        this.buySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccessPopup')
        this.buyFailPopup = director.getScene().getChildByPath('Canvas/buyFailPopup')
        this.buyFailPopup2 = director.getScene().getChildByPath('Canvas/buyFailPopup2')
    }

    addAttack() {
        this.curAp = parseInt(sys.localStorage.getItem('mph002-currentAp'))
        console.log(this.curAp)
        if (this.curAp < 100) {
            // 如果当前攻击力等级为40, 且金币数量大于升级所需金币数量
            if (this.curAp === 40) {
                if (this.curGoldNum >= parseInt(this.attackLevel3Cost)) {
                    // 减去金币数量
                    this.curGoldNum = this.curGoldNum - parseInt(this.attackLevel3Cost)
                    sys.localStorage.setItem('mph002_goldNumber', this.curGoldNum)
                    let newGoldNumber = sys.localStorage.getItem('mph002_goldNumber')
                    this.goldContainer.getComponent(Label).string = newGoldNumber

                    // 将升级后的攻击力存入缓存, 每次战斗时, 都从存储中读取攻击力
                    sys.localStorage.setItem('mph002-currentAp', 60)
                    let newCurrentAp = sys.localStorage.getItem('mph002-currentAp')

                    // 根据存入缓存的数据显示升级后的属性
                    this.curAttackPoint.getComponent(ProgressBar).progress = parseInt(newCurrentAp) / 100
                    this.attackLevel3.active = true;

                    // 更新升级下一等级所需的金币
                    this.addAttackLevel.getComponent(Label).string = this.attackLevel4Cost

                    this.showBuySuccessPopup()

                } else {
                    this.showBuyFailPopup()
                }

            } else if (this.curAp === 60) {

                if (this.curGoldNum >= parseInt(this.attackLevel4Cost)) {
                    this.curGoldNum = this.curGoldNum - parseInt(this.attackLevel4Cost)
                    sys.localStorage.setItem('mph002_goldNumber', this.curGoldNum)
                    let newGoldNumber = sys.localStorage.getItem('mph002_goldNumber')
                    this.goldContainer.getComponent(Label).string = newGoldNumber

                    sys.localStorage.setItem('mph002-currentAp', 80)
                    let newCurrentAp = sys.localStorage.getItem('mph002-currentAp')

                    this.curAttackPoint.getComponent(ProgressBar).progress = parseInt(newCurrentAp) / 100
                    this.attackLevel4.active = true;

                    this.addAttackLevel.getComponent(Label).string = this.attackLevel5Cost

                    this.showBuySuccessPopup()

                } else {
                    this.showBuyFailPopup()
                }
            } else if (this.curAp === 80) {

                if (this.curGoldNum >= parseInt(this.attackLevel5Cost)) {
                    this.curGoldNum = this.curGoldNum - parseInt(this.attackLevel5Cost)
                    sys.localStorage.setItem('mph002_goldNumber', this.curGoldNum)
                    let newGoldNumber = sys.localStorage.getItem('mph002_goldNumber')
                    this.goldContainer.getComponent(Label).string = newGoldNumber

                    sys.localStorage.setItem('mph002-currentAp', 100)
                    let newCurrentAp = sys.localStorage.getItem('mph002-currentAp')

                    this.curAttackPoint.getComponent(ProgressBar).progress = parseInt(newCurrentAp) / 100
                    this.attackLevel5.active = true;

                    this.addAttackLevel.getComponent(Label).string = '滿級'

                    this.showBuySuccessPopup()

                } else {
                    this.showBuyFailPopup()
                }
            }
        } else {
            // 如果已經滿級, 設置按鈕為不可點擊
            let addLevelNode = director.getScene().getChildByPath('Canvas/attackIcon/addLevel')
            addLevelNode.getComponent(Button).interactable = false;
        }
    }

    addHP() {
        this.curHp = parseInt(sys.localStorage.getItem('mph002-currentHp'))
        // 如果当前血量不是满级
        if (this.curHp < 100) {
            if (this.curHp === 40) {
                if (this.curDiamond >= parseInt(this.hpLevel3Cost)) {
                    // 减去金币数量
                    this.curDiamond = this.curDiamond - parseInt(this.hpLevel3Cost)
                    sys.localStorage.setItem('mph002_diamondNumber', this.curDiamond)
                    let newDiamondNumber = sys.localStorage.getItem('mph002_diamondNumber')
                    this.diamondContainer.getComponent(Label).string = newDiamondNumber

                    // 将升级后的攻击力存入缓存, 每次战斗时, 都从存储中读取攻击力
                    sys.localStorage.setItem('mph002-currentHp', 60)
                    let newCurrentHp = sys.localStorage.getItem('mph002-currentHp')

                    // 根据存入缓存的数据显示升级后的属性
                    this.curHealthPoint.getComponent(ProgressBar).progress = parseInt(newCurrentHp) / 100
                    this.hpLevel3.active = true;

                    // 更新升级下一等级所需的金币
                    this.addHpLevel.getComponent(Label).string = this.hpLevel4Cost

                    this.showBuySuccessPopup()

                } else {
                    this.showBuyFailPopup2()
                }

            } else if (this.curHp === 60) {
                if (this.curDiamond >= parseInt(this.hpLevel4Cost)) {
                    // 减去金币数量
                    this.curDiamond = this.curDiamond - parseInt(this.hpLevel4Cost)
                    sys.localStorage.setItem('mph002_diamondNumber', this.curDiamond)
                    let newDiamondNumber = sys.localStorage.getItem('mph002_diamondNumber')
                    this.diamondContainer.getComponent(Label).string = newDiamondNumber

                    // 将升级后的攻击力存入缓存, 每次战斗时, 都从存储中读取攻击力
                    sys.localStorage.setItem('mph002-currentHp', 80)
                    let newCurrentHp = sys.localStorage.getItem('mph002-currentHp')

                    // 根据存入缓存的数据显示升级后的属性
                    this.curHealthPoint.getComponent(ProgressBar).progress = parseInt(newCurrentHp) / 100
                    this.hpLevel4.active = true;

                    // 更新升级下一等级所需的金币
                    this.addHpLevel.getComponent(Label).string = this.hpLevel5Cost

                    this.showBuySuccessPopup()

                } else {
                    this.showBuyFailPopup2()
                }

            } else if (this.curHp === 80) {
                if (this.curDiamond >= parseInt(this.hpLevel5Cost)) {
                    // 减去金币数量
                    this.curDiamond = this.curDiamond - parseInt(this.hpLevel5Cost)
                    sys.localStorage.setItem('mph002_diamondNumber', this.curDiamond)
                    let newDiamondNumber = sys.localStorage.getItem('mph002_diamondNumber')
                    this.diamondContainer.getComponent(Label).string = newDiamondNumber

                    // 将升级后的攻击力存入缓存, 每次战斗时, 都从存储中读取攻击力
                    sys.localStorage.setItem('mph002-currentHp', 100)
                    let newCurrentHp = sys.localStorage.getItem('mph002-currentHp')

                    // 根据存入缓存的数据显示升级后的属性
                    this.curHealthPoint.getComponent(ProgressBar).progress = parseInt(newCurrentHp) / 100
                    this.hpLevel5.active = true;

                    // 更新升级下一等级所需的金币
                    this.addHpLevel.getComponent(Label).string = '滿級'

                    this.showBuySuccessPopup()

                } else {
                    this.showBuyFailPopup2()
                }

            }
        } else {
            // 如果已經滿級, 設置按鈕為不可點擊
            let addHpNode = director.getScene().getChildByPath('Canvas/hpIcon/addLevel')
            addHpNode.getComponent(Button).interactable = false;
        }
    }

    showBuyFailPopup() {
        this.buyFailPopup.active = true;
        this.scheduleOnce(() => {
            this.buyFailPopup.active = false;
        }, 1);
    }

    showBuyFailPopup2() {
        this.buyFailPopup2.active = true;
        this.scheduleOnce(() => {
            this.buyFailPopup2.active = false;
        }, 1);
    }

    showBuySuccessPopup() {
        this.buySuccessPopup.active = true;
        this.scheduleOnce(() => {
            this.buySuccessPopup.active = false;
        }, 1);
    }
}




