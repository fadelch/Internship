
import{ Reat,Component} from React
class D2 extends Component{
state={
    x:1 // initail value of x is 1
}
Db1=()=>{
    this.setState({
        x:this.state.x*2
    })
}

Add=()=>{
    this.setState({
        x:this.state.x+1
    })
}
Reset=()=>{
    this.setState({
        x:this.state.x = 0
    })
}
render(){
    return(
        <div>
            <button onClick={this.Add}>Add</button>
            <button onClick={this.Db1}>DB1</button>
            <button onClick={this.Reset}>Reset</button>
            <div>{this.state.x}</div>
        </div>
    )
}


}
export default D2