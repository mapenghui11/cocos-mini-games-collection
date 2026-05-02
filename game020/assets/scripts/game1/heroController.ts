import { _decorator, BatchedSkinningModelComponent, BoxCollider2D, Animation, Button, Collider2D, Vec3, Component, Contact2DType, director, EventKeyboard, find, game, Input, input, instantiate, IPhysics2DContact, KeyCode, Label, macro, Node, Prefab, ProgressBar, RigidBody2D, sys, systemEvent, v2, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('heroController')
export class heroController extends Component {

    // @property(Button)
    // leftButton: Button = null;

    // @property(Button)
    // rightButton: Button = null;

    @property(Node)
    leftButtonTouch: Node = null;

    @property(Node)
    rightButtonTouch: Node = null;

    @property(Node)
    gameOverPopup: Node = null;

    @property(Node)
    moreBtn: Node = null;

    @property(Node)
    playAgainBtn: Node = null;

    // 技能使用次数
    @property(Label)
    skill1Num: Label = null;
    @property(Label)
    skill2Num: Label = null;
    @property(Label)
    skill3Num: Label = null;
    @property(Label)
    skill4Num: Label = null;
    @property(Label)
    skill5Num: Label = null;
    @property(Label)
    skill6Num: Label = null;

    // 技能按钮
    @property(Button)
    skill1Button: Button = null;
    @property(Button)
    skill2Button: Button = null;
    @property(Button)
    skill3Button: Button = null;
    @property(Button)
    skill4Button: Button = null;
    @property(Button)
    skill5Button: Button = null;
    @property(Button)
    skill6Button: Button = null;

    @property(Node)
    settlementBg: Node = null;

    // 游戏通关后解锁的下一关卡
    nextLevel: string = '2'

    // 显示当前star的文本
    @property(Label)
    showStarNum: Label = null;

    // 显示高度的文本
    @property(Label)
    showHighLabel: Label = null;

    // 显示当前分数的文本
    @property(Label)
    curScoreLabel: Label = null;

    // 显示最高分的文本
    @property(Label)
    bestScoreLabel: Label = null;

    // 地图预制体
    @property(Prefab)
    mapPrefab: Prefab = null;
    @property(Prefab)
    mapPrefab2: Prefab = null;
    @property(Prefab)
    mapPrefab3: Prefab = null;
    @property(Prefab)
    mapPrefab4: Prefab = null;
    @property(Prefab)
    mapPrefab5: Prefab = null;

    // 地图尺寸
    mapY = 5302

    // 地图拼接数量
    mapNum: number = 15
    curMap: Prefab = this.mapPrefab

    // 通关的目标分数
    targetScore: number = 300
    // 游戏是否结束
    isGameOver: boolean = false
    // 是否允许触碰地面
    allowedToDie: boolean = true

    // 炸弹的攻击力
    bombDamage: number = 50;

    // 初始推力
    initialThrust: number = 150;
    // 推力加速度
    acceleration: number = 30;

    // 当前推力
    currentThrust: number = 0;

    // 引擎启动时间，时间越长速度越快
    accelerationTime: number = 0;

    // 左右引擎是否开启
    isLeftBtnPressed: Boolean = false;
    isRightBtnPressed: Boolean = false;

    // hero血量
    heroHp: number = 100;

    @property(Node)
    hpContainer: Node = null;

    onLoad() {

        // sys.localStorage.setItem("game020-starNumber", 2000)
        // 根据关卡改变难度
        let curLevel = sys.localStorage.getItem('game020-curLevel')

        if (curLevel === '1') {
            this.curMap = this.mapPrefab
        } else if (curLevel === '2') {
            this.nextLevel = '3'
            this.targetScore = 400
            this.mapNum = 20
            this.curMap = this.mapPrefab2
        } else if (curLevel === '3') {
            this.nextLevel = '4'
            this.targetScore = 600
            this.mapNum = 30
            this.bombDamage = 100
            this.curMap = this.mapPrefab3
        } else if (curLevel === '4') {
            this.nextLevel = '5'
            this.targetScore = 800
            this.mapNum = 40
            this.acceleration = 20
            this.bombDamage = 100
            this.curMap = this.mapPrefab4
        } else if (curLevel === '5') {
            this.nextLevel = '6'
            this.targetScore = 1000
            this.mapNum = 50
            this.acceleration = 1
            this.bombDamage = 100
            this.curMap = this.mapPrefab5
            this.initialThrust = 50;
        }

        for (let i = 0; i < this.mapNum; i++) {
            let skyMap = instantiate(this.curMap)
            skyMap.setParent(find('Canvas/bg'));
            let newYPosition = this.mapY + i * this.mapY;
            skyMap.setPosition(0, newYPosition);
        }

        this.settlementBg.children.forEach(child => {
            let position = child.position;
            child.setPosition(new Vec3(position.x, position.y, -1000));
        });

        // 设置初始速度
        this.currentThrust = this.initialThrust

        this.leftButtonTouch.on(Node.EventType.TOUCH_START, () => {this.isLeftBtnPressed = true}, this)
        this.leftButtonTouch.on(Node.EventType.TOUCH_END, () => { this.isLeftBtnPressed = false }, this)

        this.rightButtonTouch.on(Node.EventType.TOUCH_START, () => { this.isRightBtnPressed = true }, this)
        this.rightButtonTouch.on(Node.EventType.TOUCH_END, () => { this.isRightBtnPressed = false }, this)

        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.on(Input.EventType.KEY_UP, this.onKeyUp, this);

        // 显示技能使用次数
        let skill1Number = sys.localStorage.getItem("game020-skill1Num")
        this.skill1Num.string = skill1Number.toString()
        let skill2Number = sys.localStorage.getItem("game020-skill2Num")
        this.skill2Num.string = skill2Number.toString()
        let skill3Number = sys.localStorage.getItem("game020-skill3Num")
        this.skill3Num.string = skill3Number.toString()
        let skill4Number = sys.localStorage.getItem("game020-skill4Num")
        this.skill4Num.string = skill4Number.toString()
        let skill5Number = sys.localStorage.getItem("game020-skill5Num")
        this.skill5Num.string = skill5Number.toString()
        let skill6Number = sys.localStorage.getItem("game020-skill6Num")
        this.skill6Num.string = skill6Number.toString()
    }

    onKeyDown(event: EventKeyboard) {
        switch (event.keyCode) {
            case KeyCode.ARROW_LEFT:
                this.isLeftBtnPressed = true
                break;
            case KeyCode.ARROW_RIGHT:
                this.isRightBtnPressed = true
                break;
        }
    }

    onKeyUp(event: EventKeyboard) {
        switch (event.keyCode) {
            case KeyCode.ARROW_LEFT:
                this.isLeftBtnPressed = false
                break;
            case KeyCode.ARROW_RIGHT:
                this.isRightBtnPressed = false
                break;
        }
    }

    start() {
        let bestScore = sys.localStorage.getItem('game020-bestScore')

        if (bestScore === null) {
            sys.localStorage.setItem('game020-bestScore', `${0}`)
            bestScore = sys.localStorage.getItem('game020-bestScore')
        }

        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, (hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) => {
            if (box_collier.tag === 6) {
                this.heroHp -= this.bombDamage;
                this.hpContainer.setScale(this.heroHp/100, 1)
            } else if (box_collier.tag === 8) {
                this.heroHp = 0
                this.hpContainer.setScale(this.heroHp/100, 1)
            }
        }, this);

        this.schedule(() => {
            if (!this.isGameOver) {
                let curHigh = Math.floor((this.node.position.y + 420) / 100)
                this.showHighLabel.string = `${curHigh} m`

                if (curHigh > 50) {
                    this.allowedToDie = false;
                }

                if (curHigh >= this.targetScore || (!this.allowedToDie && curHigh < 1) || this.heroHp <= 0) {

                    console.log("游戏结束")

                    if (curHigh >= this.targetScore) {
                        // 执行通关逻辑
                        let unlockedLevels = sys.localStorage.getItem('game020-unlockedLevels')
                        // 如果已解锁关卡不包括2
                        if (!unlockedLevels.includes(this.nextLevel)) {
                            let unlockedLevelsArr = JSON.parse(unlockedLevels)
                            // 添加关卡2到已解锁关卡
                            unlockedLevelsArr.push(this.nextLevel)
                            sys.localStorage.setItem('game020-unlockedLevels', JSON.stringify(unlockedLevelsArr))
                        }
                    }
                    this.isGameOver = true

                    // 加上获取到的star
                    let starNum = parseInt(sys.localStorage.getItem('game020-starNumber'))
                    let curStarNum = starNum + parseInt(this.showStarNum.string)
                    sys.localStorage.setItem('game020-starNumber', curStarNum.toString())

                    // 关闭对引擎的控制
                    this.onDestroy()
                    this.rightButtonTouch.active = false
                    this.leftButtonTouch.active = false


                    if (curHigh > parseInt(bestScore)) {
                        sys.localStorage.setItem('game020-bestScore', curHigh.toString())
                    }

                    // 显示结算页面
                    this.curScoreLabel.string = curHigh.toString();
                    this.bestScoreLabel.string = sys.localStorage.getItem('game020-bestScore');
                    console.log("settlementBg", this.settlementBg)
                    this.settlementBg.active = true;
                    this.gameOverPopup.active = true;
                    this.moreBtn.active = true;
                    this.playAgainBtn.active = true;
                    console.log(this.settlementBg.active)

                    director.emit("gameOver")
                }
            }
        }, 0.2, macro.REPEAT_FOREVER, 0)
    }

    onDestroy() {
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.off(Input.EventType.KEY_UP, this.onKeyUp, this);
    }

    update(deltaTime: number) {

        if (this.isLeftBtnPressed && this.isRightBtnPressed) {
            // 计算引擎打开的时间
            this.accelerationTime += deltaTime;
            // 根据引擎打开时间计算推力的大小
            this.currentThrust = this.initialThrust + this.acceleration * this.accelerationTime

            if (this.currentThrust > 250) {
                this.currentThrust = 250 
            }
            console.log(this.currentThrust)

            this.node.getComponent(RigidBody2D).applyForceToCenter(v2(0, this.currentThrust), true)

        } else if (this.isLeftBtnPressed && !this.isRightBtnPressed) {
            this.node.getComponent(RigidBody2D).applyForceToCenter(new Vec2(-100, this.currentThrust), true);

        } else if (!this.isLeftBtnPressed && this.isRightBtnPressed) {

            this.node.getComponent(RigidBody2D).applyForceToCenter(new Vec2(100, this.currentThrust), true);
        }
    }



    // 释放技能

    // 保护罩
    useSkill1() {
        // 获取技能使用次数
        let curSkill1Num = parseInt(this.skill1Num.string)
        if (curSkill1Num > 0) {
            this.bombDamage = 10;
            sys.localStorage.setItem("game020-skill1Num", (curSkill1Num - 1).toString())
            this.skill1Num.string = `${sys.localStorage.getItem("game020-skill1Num")}`
        }
        this.skill1Button.interactable = false
    }

    // 回血
    useSkill2() {
        let curSkill2Num = parseInt(this.skill2Num.string)
        if (curSkill2Num > 0 && this.heroHp < 100) {
            this.heroHp += 20
            this.hpContainer.setScale(this.heroHp / 100, 1)
            sys.localStorage.setItem("game020-skill2Num", (curSkill2Num - 1).toString())
            this.skill2Num.string = `${sys.localStorage.getItem("game020-skill2Num")}`
        }
    }

    // 加速
    useSkill3() {
        let curSkill3Num = parseInt(this.skill3Num.string)
        if (curSkill3Num > 0) {
            this.acceleration += 20
            sys.localStorage.setItem("game020-skill3Num", (curSkill3Num - 1).toString())
            this.skill3Num.string = `${sys.localStorage.getItem("game020-skill3Num")}`
        }
        this.skill3Button.interactable = false
    }

    // 磁铁
    useSkill4() {
        let curSkill4Num = parseInt(this.skill4Num.string)
        if (curSkill4Num > 0) {
            director.emit("userMagnet")
            sys.localStorage.setItem("game020-skill4Num", (curSkill4Num - 1).toString())
            this.skill4Num.string = `${sys.localStorage.getItem("game020-skill4Num")}`
        }
        this.skill4Button.interactable = false
    }

    // 摧毁敌人
    useSkill5() {
        let curSkill5Num = parseInt(this.skill5Num.string)
        if (curSkill5Num > 0) {
            director.emit("userDestoryEnemy")
            sys.localStorage.setItem("game020-skill5Num", (curSkill5Num - 1).toString())
            this.skill5Num.string = `${sys.localStorage.getItem("game020-skill5Num")}`
        }
        this.skill5Button.interactable = false
    }

    // 复活
    useSkill6() {
        let curSkill6Num = parseInt(this.skill6Num.string)
        if (curSkill6Num > 0) {
            this.heroHp = 100;
            this.hpContainer.setScale(this.heroHp / 100, 1)
            sys.localStorage.setItem("game020-skill6Num", (curSkill6Num - 1).toString())
            this.skill6Num.string = `${sys.localStorage.getItem("game020-skill6Num")}`
        }
        this.skill6Button.interactable = false
    }
}

