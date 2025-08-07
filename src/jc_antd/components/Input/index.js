export function Input(props) {
  console.log('render Input', props.placeholder, Date.now());
  return <input {...props} />;
}
