import './ProgressBar.css';

function ProgressBar(props)
{
	console.log(props);
	return (
			<div className="progress-bar">
				<div className="progress-bar-fill" style={{ width: `${props.percent}%`,background: 'green' }}>

				</div>
			</div>
	)
}
export default ProgressBar;