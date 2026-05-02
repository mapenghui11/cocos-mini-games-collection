import { _decorator, Button, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Label, Node, RigidBody2D, sys, Tween, v2, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ballController')
export class ballController extends Component {

    @property(Node)
    star1: Node = null;

    @property(Node)
    star2: Node = null;

    @property(Node)
    star3: Node = null;

    @property(Label)
    skill1NumLabel: Label = null;

    @property(Label)
    skill2NumLabel: Label = null;

    @property(Label)
    skill3NumLabel: Label = null;

    @property(Label)
    skill4NumLabel: Label = null;

    @property(Node)
    successPopup: Node = null;

    @property(Node)
    failPopup: Node = null;

    @property(Button)
    replayButton: Button = null;

    starNum: number = 0;

    // 倒计时
    @property(Label)
    timerLabel: Label = null;
    time: number = 60; // 初始时间
    interval: number = 1; // 定时间隔，单位为秒

    curLevelIndex: number = 0
    nextLevel: String = "2"

    isGameOver: boolean = false;

    onLoad() {

        for (let i = 1; i < 5; i++) {
            let skillNum = sys.localStorage.getItem(`game028-skill${i}Num`)

            if (skillNum === null) {
                sys.localStorage.setItem(`game028-skill${i}Num`, 0)
                skillNum = sys.localStorage.getItem(`game028-skill${i}Num`)
            }

            let skillNumLabel = director.getScene().getChildByPath(`Canvas/allProps/props${i}/Label`)
            skillNumLabel.getComponent(Label).string = skillNum
        }
    }

    start() {
        // 获取刚体
        let ballRigidBody = this.node.getComponent(RigidBody2D);
        // 设置线速度和角速度衰弱
        ballRigidBody.linearDamping = 1;
        ballRigidBody.angularDamping = 1;
        // 施加推力
        ballRigidBody.applyForceToCenter(v2(1000, 0), true)

        this.schedule(this.updateTimer, this.interval);

        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, (hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) => {
            if (box_collier.tag === 1) {
                this.scheduleOnce(() => {
                    this.star1.destroy()
                    this.starNum += 1
                }, 0);
            } else if (box_collier.tag === 2) {
                this.scheduleOnce(() => {
                    this.star2.destroy()
                    this.starNum += 1
                }, 0);
            } else if (box_collier.tag === 3) {
                this.scheduleOnce(() => {
                    this.star3.destroy()
                    this.starNum += 1
                }, 0);
            } 
            // 如果检测到的碰撞体是地面，游戏失败
              else if (box_collier.tag === 222 && !this.isGameOver) {
                this.isGameOver = true;
                this.failPopup.active = true;
                this.scheduleOnce(() => {
                    this.node.destroy()
                })
                this.replayButton.interactable = false
            // 如果检测到的碰撞体是角色，游戏胜利
            } else if (box_collier.tag === 555 && !this.isGameOver) {
                this.isGameOver = true;
                this.gameSuccess()
                this.replayButton.interactable = false
            }
        }, this);
    }

    gameSuccess() {
        // 销毁ball
        this.scheduleOnce(() => {
            this.node.destroy()
        })

        // 显示弹窗
        this.successPopup.active = true;
        // 显示获取星星
        for (let i = 1; i<this.starNum+1; i++) {
            let star = director.getScene().getChildByPath(`Canvas/successPopup/star${i}`)
            star.getComponent(Button).interactable = true;
        }
        // 解锁下一关卡
        let unlockLevel = sys.localStorage.getItem("game028-unlockLevel")
        if (!unlockLevel.includes(this.nextLevel)) {   
            let curUnlockedArr = JSON.parse(unlockLevel)
            curUnlockedArr.push(this.nextLevel)
            sys.localStorage.setItem('game028-unlockLevel', JSON.stringify(curUnlockedArr))

            // 龙珠数量加1
            let ballNum = sys.localStorage.getItem("game028-ballNum")
            sys.localStorage.setItem("game028-ballNum", parseInt(ballNum) + 1)
        }
        // 记录当前关卡的成绩
        let allLevelScore = sys.localStorage.getItem("game028-allLevelScore")    
        let allLevelScoreArr = JSON.parse(allLevelScore)
        allLevelScoreArr[this.curLevelIndex] = this.starNum
        sys.localStorage.setItem('game028-allLevelScore', JSON.stringify(allLevelScoreArr))
        // 将获得的星星存入缓存
        let starNum = sys.localStorage.getItem("game028-starNum")
        console.log("starNum:", starNum)
        let curStarNum = parseInt(starNum) + this.starNum
        sys.localStorage.setItem("game028-starNum", curStarNum.toString())
    }

    updateTimer() {
        this.time -= this.interval;
        this.timerLabel.string = `${this.time.toFixed(0)}s`;
        if (this.time === 0) {
            this.unschedule(this.updateTimer);
            this.failPopup.active = true;
            this.isGameOver = true;
        }
    }

    // 延时道具的点击事件
    extensionTime() {
        let skill1Num = sys.localStorage.getItem("game028-skill1Num")
        if (skill1Num > 0 && this.time !== 0) {
            this.time += 60

            this.skill1NumLabel.string = (parseInt(skill1Num) - 1).toString()
            sys.localStorage.setItem("game028-skill1Num", parseInt(skill1Num) - 1)
        }
    }

    // 固定道具的点击事件
    fixedBall() {
        let skill2Num = sys.localStorage.getItem("game028-skill2Num")
        if (skill2Num > 0) {
            let ballRigidBody = this.node.getComponent(RigidBody2D);
            // 设置线速度和角速度衰弱
            ballRigidBody.linearDamping = 10;
            ballRigidBody.angularDamping = 10;

            this.skill2NumLabel.string = (parseInt(skill2Num) - 1).toString()
            sys.localStorage.setItem("game028-skill2Num", parseInt(skill2Num) - 1)
        }
    }

    magnet() {
        let skill4Num = sys.localStorage.getItem("game028-skill4Num")
        if (skill4Num > 0) {
            let tween = new Tween(this.node);
            tween.to(1, {position: new Vec3(0, -220, 0)}).start()

            this.skill4NumLabel.string = (parseInt(skill4Num) - 1).toString()
            sys.localStorage.setItem("game028-skill4Num", parseInt(skill4Num) - 1)
        }
    }

    saw() {
        let skill3Num = sys.localStorage.getItem("game028-skill3Num")
        if (skill3Num > 0) {
            this.skill3NumLabel.string = (parseInt(skill3Num) - 1).toString()
            sys.localStorage.setItem("game028-skill3Num", parseInt(skill3Num) - 1)
        }
    }

    update(deltaTime: number) {

    }
}


