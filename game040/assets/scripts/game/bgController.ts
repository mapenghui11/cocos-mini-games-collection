import { _decorator, Button, Component, director, find, Input, input, instantiate, Label, Node, Prefab, sys, UITransform, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bgController')
export class bgController extends Component {

    curLevel: number = null;

    isGameOver: boolean = false;

    // 生成的平台數量，生成的角色种类数量
    platformNum: number = 3;
    // 空余平台数量
    emptyPlatformNum: number = 2;
    // 总平台数量
    allPlatformNum: number = 5;

    // 單個平台生成的角色数量, 每个角色生成的数量
    createRoleNum: number = 4;

    // 当前点击位置
    curTouchPos: Vec3 = null;
    // 当前是否选择角色
    isClickRole: boolean = null;
    // 当前选择的角色
    targetRole: number = 0;
    // 当前选择的角色在位置数组中的索引
    curRoleindex: number = null;
    // 当前选择角色所在的平台
    curClickPlatform: number = null
    // 是否允许选择其他角色
    isAllowOnclick: boolean = true

    // 生成角色的随机数组
    roleArray: Array<number> = null;
    // 用于存放角色的位置信息
    roleData: { index: number, position: Vec3 }[] = [];

    platformPosX: Array<number> = [-188, 188, -188, 188, -188, 188, -188, 188]
    platformPosY: Array<number> = [200, 200, 50, 50, -100, -100, -250, -250]

    roleInterval: Array<number> = [-80, -20, 40, 100]

    @property(Prefab)
    platform: Prefab = null;

    @property(Node)
    canvasSize: Node = null;

    @property(Node)
    allButton: Node = null;

    @property(Node)
    settlementBg: Node = null;

    // 移动次数
    @property(Label)
    moveCountLabel: Label = null;

    // 倒计时
    @property(Label)
    timerLabel: Label = null;

    @property(Label)
    goldcoinLabel: Label = null;

    totalTime: number = 60;
    interval: number = 1;
    moveCount: number = 15;

    @property(Button)
    skill1Button: Button = null;

    @property(Button)
    skill2Button: Button = null;

    @property(Button)
    skill3Button: Button = null;

    @property(Node)
    finger1: Node = null;
    @property(Node)
    finger2: Node = null;

    onLoad() {
        this.curLevel = parseInt(sys.localStorage.getItem('game040-curLevel'))

        if (this.curLevel === 1) {
            this.platformNum = 2;
            this.emptyPlatformNum = 0;
            this.roleArray = [1, 1, 1, 1]
        } else if (this.curLevel === 2) {
            this.platformNum = 3;
            this.emptyPlatformNum = 2;
        } else if (this.curLevel === 3) {
            this.platformNum = 3;
            this.emptyPlatformNum = 2;
            this.totalTime = 40;
        } else if (this.curLevel === 4) {
            this.platformNum = 4;
            this.emptyPlatformNum = 2;
            this.totalTime = 40;
        } else if (this.curLevel === 5) {
            this.platformNum = 4;
            this.emptyPlatformNum = 1;
            this.totalTime = 30;
            this.moveCount = 10
        }

        this.timerLabel.string = `${this.totalTime}s`
        this.moveCountLabel.string = `${this.moveCount}`

        this.allPlatformNum = this.platformNum + this.emptyPlatformNum

        for (let t = 1; t < this.allPlatformNum + 1; t++) {
            let button = this.allButton.getChildByName(`Button${t}`)
            button.getComponent(Button).interactable = true
        }

        for (let i = 1; i < 6; i++) {
            if (this.curLevel === i) {
                let levelLabel = director.getScene().getChildByPath(`Canvas/allLevel/level${i}`)
                levelLabel.active = true
            }
        }

        for (let i = 1; i < 4; i++) {
            let skillNum = sys.localStorage.getItem(`game040-skill${i}Num`)
            if (skillNum === null) {
                sys.localStorage.setItem(`game040-skill${i}Num`, 0)
                skillNum = sys.localStorage.getItem(`game040-skill${i}Num`)
            }
            let skillNumLabel = director.getScene().getChildByPath(`Canvas/allSkill/skill${i}/Label`)
            skillNumLabel.getComponent(Label).string = skillNum
        }
    }

    start() {

        // 生成平台
        for (let p = 0; p < this.allPlatformNum; p++) {
            let platform = instantiate(this.platform)
            platform.setParent(find('Canvas'));
            platform.setSiblingIndex(4)
            platform.setPosition(this.platformPosX[p], this.platformPosY[p]);
        }

        // 生成角色
        if (this.curLevel === 1) {
            let index = 0
            let rolePrefab = director.getScene().getChildByPath(`Canvas/allRole/role1`)
            for (let n = 0; n < 5; n++) {
                index++
                let role = instantiate(rolePrefab)
                role.setParent(find('Canvas'))
                role.setSiblingIndex(10)
                if (n > 0) {
                    role.setScale(-1, 1)
                    role.setPosition(188 + this.roleInterval[n], 240)
                } else {
                    role.setPosition(-188 + this.roleInterval[n], 240)
                }
                this.roleData.push({ index, position: role.position.clone() });
            }
            this.finger1.active = true
        } else {
            let index = 0
            this.roleArray = this.generateShuffledArray(this.platformNum)
            if (this.curLevel === 5) {
                this.roleArray = [2, 3, 4, 3, 2, 1, 4, 1, 1, 4, 1, 3, 2, 4, 3, 2]
            }
            for (let n = 0; n < this.platformNum; n++) {
                for (let m = 0; m < this.createRoleNum; m++) {
                    index++
                    let curRole = this.roleArray[index - 1]
                    let rolePrefab = director.getScene().getChildByPath(`Canvas/allRole/role${curRole}`)
                    let role = instantiate(rolePrefab)
                    role.setParent(find('Canvas'))
                    role.setSiblingIndex(10)
                    if (curRole === 3) {
                        role.setPosition(this.platformPosX[n] + this.roleInterval[m], this.platformPosY[n] + 60)
                    } else {
                        role.setPosition(this.platformPosX[n] + this.roleInterval[m], this.platformPosY[n] + 40)
                    }
                    if (n % 2 !== 0) {
                        role.setScale(-1, 1)
                    }
                    this.roleData.push({ index, position: role.position.clone() });
                }
            }
        }

        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)

        director.on('returnNewRoleData', (roleData) => {
            this.roleData = roleData
            this.isAllowOnclick = true

            this.moveCountLabel.string = `${this.moveCount -= 1}`

            let minX: Array<number> = [-320, 60, -320, 60, -320, 60, -320, 60]
            let maxX: Array<number> = [-60, 320, -60, 320, -60, 320, -60, 320]
            let minY: Array<number> = [200, 200, 50, 50, -100, -100, -250, -250]
            let maxY: Array<number> = [300, 300, 150, 150, 0, 0, -150, -150]

            let allPlatformsEqual = true;

            // 游戏胜利的判定
            for (let e = 0; e < this.allPlatformNum; e++) {
                let roleOnPlatformIndexList = []
                this.roleData.forEach(data => {
                    let { x, y } = data.position;

                    if (x >= minX[e] && x <= maxX[e] && y >= minY[e] && y <= maxY[e]) {
                        roleOnPlatformIndexList.push(this.roleArray[data.index - 1])
                    }
                });
                if (roleOnPlatformIndexList.length === 4) {
                    let allEqual = true;
                    let firstValue = roleOnPlatformIndexList[0];

                    for (let index of roleOnPlatformIndexList) {
                        if (index !== firstValue) {
                            allEqual = false;
                            if (this.moveCount === 0) {
                                this.gameOver('fail')
                            }
                            return;
                        }
                    }

                    if (!allEqual) {
                        allPlatformsEqual = false;
                        if (this.moveCount === 0) {
                            this.gameOver('fail')
                        }
                        return;
                    }

                } else if (roleOnPlatformIndexList.length === 0) {
                    continue
                } else {
                    if (this.moveCount === 0) {
                        this.gameOver('fail')
                    }
                    return
                }
            }

            if (allPlatformsEqual) {
                this.scheduleOnce(() => {
                    this.gameOver('success')
                }, 0.8)
            }
        }, this)

        this.schedule(this.updateTimer, this.interval);
    }

    onTouchStart(event) {
        let touchPos = event.getUILocation();
        this.curTouchPos = this.canvasSize.getComponent(UITransform).convertToNodeSpaceAR(new Vec3(touchPos.x, touchPos.y, 0));
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    generateShuffledArray(num: number): number[] {
        let baseArray = Array.from({ length: num }, (_, i) => i + 1);
        let repeatedArray: number[] = [];
        for (let i = 0; i < 4; i++) {
            repeatedArray = repeatedArray.concat(baseArray);
        }

        for (let i = repeatedArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [repeatedArray[i], repeatedArray[j]] = [repeatedArray[j], repeatedArray[i]];
        }
        return repeatedArray;
    }

    roleOnClick(num: number) {
        let minX: Array<number> = [-320, 60, -320, 60, -320, 60, -320, 60]
        let maxX: Array<number> = [-60, 320, -60, 320, -60, 320, -60, 320]
        let minY: Array<number> = [200, 200, 50, 50, -100, -100, -250, -250]
        let maxY: Array<number> = [300, 300, 150, 150, 0, 0, -150, -150]

        let minXValue = (num % 2 === 0) ? Infinity : -Infinity;
        let maxXValue = (num % 2 === 0) ? Infinity : -Infinity;

        if (!this.isAllowOnclick) {
            return
        }

        // 检查当前是否有点击角色
        if (this.isClickRole === null || this.isClickRole === false) {

            // 当前角色点击的角色的平台
            this.curClickPlatform = num

            // 发送当前角色的位置信息
            director.emit("getRolePosData", this.roleData)

            let result: { index: number, position: Vec3 } | null = null;
            this.roleData.forEach(data => {
                let { x, y } = data.position;
                if (x >= minX[num - 1] && x <= maxX[num - 1] && y >= minY[num - 1] && y <= maxY[num - 1]) {
                    if ((num % 2 === 0 && x < maxXValue) || (num % 2 !== 0 && x > maxXValue)) {
                        maxXValue = x;
                        result = data;
                    }
                }
            });

            if (result) {
                this.curRoleindex = result.index
                this.targetRole = this.roleArray[this.curRoleindex - 1]
                director.emit(`selectRole${this.roleArray[this.curRoleindex - 1]}`, result.position)
                this.isClickRole = true
                if (this.curLevel === 1) {
                    this.finger1.active = false
                    this.finger2.active = true
                }
            }
        } else {
            // 获取到该平台上最里面的位置
            if (this.curClickPlatform !== num) {

                this.isAllowOnclick = false
                let roleOnPlatformCount = 0

                this.roleData.forEach(data => {
                    let { x, y } = data.position;

                    if (x >= minX[num - 1] && x <= maxX[num - 1] && y >= minY[num - 1] && y <= maxY[num - 1]) {
                        roleOnPlatformCount++
                        if ((num % 2 === 0 && x < minXValue) || (num % 2 !== 0 && x > minXValue)) {
                            minXValue = x;
                        }
                    }
                });
                if (roleOnPlatformCount === 4) {
                    this.isAllowOnclick = true
                    return
                }
                if (minXValue === Infinity || minXValue === -Infinity) {
                    let int = (num % 2 === 0) ? 100 : -80;
                    let targetPos = new Vec3(this.platformPosX[num - 1] + int, this.platformPosY[num - 1], 0)
                    director.emit(`role${this.targetRole}Move`, targetPos, this.curRoleindex)
                } else {
                    let int = (num % 2 === 0) ? -60 : 60;
                    let targetPos = new Vec3(minXValue + int, this.platformPosY[num - 1], 0)
                    director.emit(`role${this.targetRole}Move`, targetPos, this.curRoleindex)
                }
                this.isClickRole = false
                if (this.curLevel === 1) {
                    this.finger2.active = false
                }
            }
        }
    }

    gameOver(result: string) {
        this.unschedule(this.updateTimer);
        // 所有按钮停止监听
        for (let s = 1; s < this.allPlatformNum + 1; s++) {
            let button = this.allButton.getChildByName(`Button${s}`)
            button.getComponent(Button).interactable = false
        }
        input.off(Input.EventType.TOUCH_START, this.onTouchStart, this)
        director.emit(`${result}`)

        if (result === 'success') {
            let addCoinNum = this.curLevel * 3
            this.goldcoinLabel.string = `${addCoinNum}`
            let curCoinNum = sys.localStorage.getItem('game040-coinNum')
            sys.localStorage.setItem('game040-coinNum', parseInt(curCoinNum) + addCoinNum)

            let unlockLevel = sys.localStorage.getItem('game040-unlockLevel')
            let nextLevel = this.curLevel + 1
            if (!unlockLevel.includes(nextLevel)) {
                let unlockLevelsArr = JSON.parse(unlockLevel)
                unlockLevelsArr.push(nextLevel)
                sys.localStorage.setItem('game040-unlockLevel', JSON.stringify(unlockLevelsArr))
            }
        }

        this.settlementBg.getChildByName(`${result}`).active = true
        this.settlementBg.getChildByPath(`allLevel/level${this.curLevel}`).active = true
        this.settlementBg.active = true
    }

    updateTimer() {
        this.totalTime -= this.interval;
        this.timerLabel.string = `${this.totalTime.toFixed(0)}s`;
        if (this.totalTime === 0) {
            this.unschedule(this.updateTimer);
            this.gameOver('fail')
        }
    }

    skill1() {
        let skillNum = parseInt(sys.localStorage.getItem('game040-skill1Num'))
        if (skillNum > 0) {
            this.totalTime += 20
            this.skill1Button.interactable = false
            sys.localStorage.setItem('game040-skill1Num', skillNum - 1)
            let skillLabel = director.getScene().getChildByPath('Canvas/allSkill/skill1/Label')
            skillLabel.getComponent(Label).string = `${sys.localStorage.getItem('game040-skill1Num')}`
        }
    }

    skill2() {
        let skillNum = parseInt(sys.localStorage.getItem('game040-skill2Num'))
        if (skillNum > 0) {
            this.moveCount += 3
            this.moveCountLabel.string = `${this.moveCount}`
            this.skill2Button.interactable = false
            sys.localStorage.setItem('game040-skill2Num', skillNum - 1)
            let skillLabel = director.getScene().getChildByPath('Canvas/allSkill/skill2/Label')
            skillLabel.getComponent(Label).string = `${sys.localStorage.getItem('game040-skill2Num')}`
        }
    }

    skill3() {
        let skillNum = parseInt(sys.localStorage.getItem('game040-skill3Num'))
        if (this.allPlatformNum < 8 && skillNum > 0) {
            let button = this.allButton.getChildByName(`Button${this.allPlatformNum + 1}`)
            button.getComponent(Button).interactable = true

            let platform = instantiate(this.platform)
            platform.setParent(find('Canvas'));
            platform.setSiblingIndex(4)
            platform.setPosition(this.platformPosX[this.allPlatformNum], this.platformPosY[this.allPlatformNum]);
            this.allPlatformNum += 1
            this.skill3Button.interactable = false

            sys.localStorage.setItem('game040-skill3Num', skillNum - 1)
            let skillLabel = director.getScene().getChildByPath('Canvas/allSkill/skill3/Label')
            skillLabel.getComponent(Label).string = `${sys.localStorage.getItem('game040-skill3Num')}`
        }
    }

    back() {
        director.loadScene('selectLevel')
    }

    replay() {
        director.loadScene('game')
    }

    platform1() {
        this.roleOnClick(1)
    }

    platform2() {
        this.roleOnClick(2)
    }

    platform3() {
        this.roleOnClick(3)
    }

    platform4() {
        this.roleOnClick(4)
    }

    platform5() {
        this.roleOnClick(5)
    }

    platform6() {
        this.roleOnClick(6)
    }

    platform7() {
        this.roleOnClick(7)
    }

    platform8() {
        this.roleOnClick(8)
    }
}

