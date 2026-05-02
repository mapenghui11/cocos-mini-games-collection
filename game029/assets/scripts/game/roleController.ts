import { _decorator, Button, Camera, Canvas, Collider2D, Component, Contact2DType, director, ERigidBody2DType, Input, input, IPhysics2DContact, Label, Node, PhysicsSystem2D, RigidBody, RigidBody2D, sys, UI, UITransform, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    roleHp: number = 100;

    highestHp: number = 0;

    curLevel: number = 1;
    nextLevel: number = 2;

    curTouchPos: Vec3 = null;

    boxCollierNode: Node = null;

    canDestroy: boolean = true;

    // 是否碰到障碍物的左边
    isCollisionLeft: boolean = false;
    // 碰到障碍物左边时角色节点的x坐标
    roleCollisionLeftPosX: number = 0;

    isCollisionRight: boolean = false;
    roleCollisionRightPosX: number = 0;

    @property(Label)
    roleHpLabel: Label = null;

    @property(Node)
    canvasSize: Node = null;

    @property(Canvas)
    canvas: Canvas = null;

    @property(Camera)
    camera: Camera = null;

    @property(Node)
    settlementBg: Node = null;

    @property(Label)
    starNumLabel: Label = null;

    @property(Label)
    finalHpLabel: Label = null;

    @property(Label)
    highestHpLabel: Label = null;

    @property(Label)
    skill1NumLabel: Label = null;
    @property(Label)
    skill2NumLabel: Label = null;
    @property(Label)
    skill3NumLabel: Label = null;
    @property(Label)
    skill4NumLabel: Label = null;

    @property(Button)
    skill1Button: Button = null;
    @property(Button)
    skill2Button: Button = null;
    @property(Button)
    skill3Button: Button = null;
    @property(Button)
    skill4Button: Button = null;

    onLoad() {

        let curLevel = sys.localStorage.getItem('game029-curLevel')
        this.curLevel = parseInt(curLevel)
        this.nextLevel = this.curLevel + 1

        for (let i = 1; i<5; i++) {
            let skillNum = sys.localStorage.getItem(`game029-skill${i}Num`)
            if (skillNum === null) {
                sys.localStorage.setItem(`game029-skill${i}Num`, 0)
                skillNum = sys.localStorage.getItem(`game029-skill${i}Num`)
            }

            let skillNumLabel = director.getScene().getChildByPath(`Canvas/skill${i}/skill${i}NumLabel`)

            skillNumLabel.getComponent(Label).string = `${skillNum}`

        }
    }

    start() {

        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        let highestHp = sys.localStorage.getItem("game029-highestHp")
        if (highestHp === null) {
            sys.localStorage.setItem("game029-highestHp", 0)
            highestHp = sys.localStorage.getItem("game029-highestHp")
        }
        this.highestHp = highestHp

        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)

        director.on("gameSuccess", () => {
            this.gameOver("success")
        })

        director.on("useSkill1", () => {
            this.roleHp += 50;
            this.roleHpLabel.string = `${this.roleHp}`;
        }) 
    }

    onTouchMove(event) {
        let touchPos = event.getUILocation();
        this.curTouchPos = this.canvasSize.getComponent(UITransform).convertToNodeSpaceAR(new Vec3(touchPos.x, touchPos.y, 0));
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        this.boxCollierNode = box_collier.node
        if (box_collier.tag === 999) {
            this.isCollisionLeft = true
            this.roleCollisionLeftPosX = this.node.position.x
        }
        if (box_collier.tag === 9999) {
            this.isCollisionRight = true
            this.roleCollisionRightPosX = this.node.position.x
        }
        // 如果碰到黑星龙珠
        if (box_collier.tag >= 1 && box_collier.tag <= 7 && this.canDestroy) {
            // 地图停止移动
            director.emit('stopMove')
            this.canDestroy = false;
            for (let i = 1; i < 8; i++) {
                if (i === box_collier.tag) {
                    this.applyDamageOverTime1(i, 1, 0.1, () => {
                        // 取消所有调度函数
                        this.unscheduleAllCallbacks();

                        if (box_collier && box_collier.node) {
                            box_collier.node.destroy();
                        }
                        director.emit('startMove');
                        this.scheduleOnce(() => {
                            this.canDestroy = true;
                        }, 0.5);
                    })
                }
            }
        } else if (box_collier.tag >= 11 && box_collier.tag <= 17) {
            for (let j = 11; j < 18; j++) {
                if (j === box_collier.tag) {
                    this.applyDamageOverTime2(j - 10, -1, 0.1, () => { })
                }
            }
            this.scheduleOnce(() => {
                if (box_collier && box_collier.node) {
                    box_collier.node.destroy();
                }
            }, 0);
        } else if (box_collier.tag === 88) {
            let curStarNum = this.starNumLabel.string
            this.starNumLabel.string = `${parseInt(curStarNum) + 1}`
        }

        // 重置角色的位置
        this.node.setPosition(0, 0)
    }

    update(deltaTime: number) {
        if (this.isCollisionLeft) {
            if (this.curTouchPos.x < this.roleCollisionLeftPosX) {
                this.isCollisionLeft = false
            } else {
                if (this.boxCollierNode) {
                    let screenPosition = new Vec3();
                    let worldPosition = this.boxCollierNode.getWorldPosition();
                    this.camera.convertToUINode(worldPosition, this.canvas.node, screenPosition);

                    if (screenPosition.y < -90) {
                        this.isCollisionLeft = false;
                    }
                }
            }
        }
        if (this.isCollisionRight) {
            if (this.curTouchPos.x > this.roleCollisionRightPosX) {
                this.isCollisionRight = false
            } else {
                if (this.boxCollierNode) {
                    let screenPosition = new Vec3();
                    let worldPosition = this.boxCollierNode.getWorldPosition();
                    this.camera.convertToUINode(worldPosition, this.canvas.node, screenPosition);

                    if (screenPosition.y < -90) {
                        this.isCollisionRight = false;
                    }
                }
            }
        }
        if (this.curTouchPos && !this.isCollisionLeft && !this.isCollisionRight) {
            this.node.setPosition(this.curTouchPos.x, 0)
        }
    }

    applyDamageOverTime1(damage: number, addHp: number, interval: number, onEndCallback: () => void) {
        let remainingDamage = damage;

        const damageCallback = () => {
            if (!this.boxCollierNode) {
                this.unschedule(damageCallback);
                return;
            }

            if (this.roleHp <= 0) {
                // this.unschedule(damageCallback);
                this.unscheduleAllCallbacks();
                this.gameOver("fail")
                return;
            }

            this.boxCollierNode.setScale(0.95, 0.95, 0);
            this.scheduleOnce(() => {
                if (this.boxCollierNode) {
                    this.boxCollierNode.setScale(1, 1, 0);
                }
            }, 0.02);

            remainingDamage--;
            this.roleHp -= addHp;
            this.roleHpLabel.string = `${this.roleHp}`;

            if (remainingDamage <= 0) {
                this.unschedule(damageCallback);
                if (onEndCallback) {
                    onEndCallback();
                }
            }
        };

        this.schedule(damageCallback, interval, damage - 1);
    }

    applyDamageOverTime2(damage: number, addHp: number, interval: number, onEndCallback: () => void) {
        let remainingDamage = damage;
        this.schedule(() => {
            remainingDamage--;
            this.roleHp -= addHp;
            this.roleHpLabel.string = `${this.roleHp}`;
            if (remainingDamage <= 0) {
                this.unschedule(this);
                if (onEndCallback) {
                    onEndCallback();
                }
            }
        }, interval, damage - 1);
    }

    gameOver(result:string) {
        director.emit('stopMove')
        director.emit('gameOver')
        this.finalHpLabel.string = `${this.roleHp}`
        this.highestHpLabel.string = `${this.highestHp}`
        this.settlementBg.active = true;
        this.settlementBg.getChildByName(`${result}Popup`).active = true;

        // 将获取的星星数量存入缓存
        let starNum = sys.localStorage.getItem("game029-starNum")
        let curStarNum = parseInt(starNum) + parseInt(this.starNumLabel.string)
        sys.localStorage.setItem("game029-starNum", curStarNum)

        // 将最高生命值存入缓存
        if (this.roleHp > this.highestHp) {
            sys.localStorage.setItem('game029-highestHp', this.roleHp)
        }        

        // 通关后解锁关卡
        if (result === "success") {
            let unlockedLevel = sys.localStorage.getItem('game029-unlockedLevel')
            console.log('已解锁关卡：', unlockedLevel)
            if (!unlockedLevel.includes(this.nextLevel)) {
                let unlockedLevelsArr = JSON.parse(unlockedLevel)
                unlockedLevelsArr.push(this.nextLevel)
                sys.localStorage.setItem('game029-unlockedLevel', JSON.stringify(unlockedLevelsArr))
            }
        }
    }

    // 恢复生命值
    useSkill1() {
        let curSkill1Num = parseInt(this.skill1NumLabel.string)
        if (curSkill1Num > 0) {
            director.emit('useSkill1')
            sys.localStorage.setItem("game029-skill1Num", (curSkill1Num - 1).toString())
            this.skill1NumLabel.string = `${sys.localStorage.getItem("game029-skill1Num")}`
        }
        this.skill1Button.interactable = false
    }

    useSkill2() {
        let curSkill2Num = parseInt(this.skill2NumLabel.string)
        if (curSkill2Num > 0) {
            director.emit('useSkill2')
            sys.localStorage.setItem("game029-skill2Num", (curSkill2Num - 1).toString())
            this.skill2NumLabel.string = `${sys.localStorage.getItem("game029-skill2Num")}`
        }
        this.skill2Button.interactable = false
    }

    useSkill3() {
        let curSkill3Num = parseInt(this.skill3NumLabel.string)
        if (curSkill3Num > 0) {
            director.emit('useSkill3')

            let curStarNum = this.starNumLabel.string
            this.starNumLabel.string = `${parseInt(curStarNum) + this.getRandom(10, 20)}`

            sys.localStorage.setItem("game029-skill3Num", (curSkill3Num - 1).toString())
            this.skill3NumLabel.string = `${sys.localStorage.getItem("game029-skill3Num")}`
        }
        this.skill3Button.interactable = false
    }

    useSkill4() {
        let curSkill4Num = parseInt(this.skill4NumLabel.string)
        if (curSkill4Num > 0) {
            
            
            sys.localStorage.setItem("game029-skill4Num", (curSkill4Num - 1).toString())
            this.skill4NumLabel.string = `${sys.localStorage.getItem("game029-skill4Num")}`
        }
        this.skill4Button.interactable = false
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

