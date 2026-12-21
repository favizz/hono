/** @jsxImportSource react **/

export const buildPage = () => {
  const Content = () => (
    <>
      <p id='a' className='class-name'>
        1<br />a
      </p>
      <p id='b' className='class-name'>
        2<br />b
      </p>
      <div dangerouslySetInnerHTML={{ __html: '<p id="c" class="class-name">3<br/>c</p>' }} />
      {null}
      {undefined}
    </>
  )

  const Form = () => (
    <form>
      <input type='text' value='1234567890 < 1234567891' readOnly tabIndex={0} />
      <input type='checkbox' value='1234567890 < 1234567891' defaultChecked={true} tabIndex={0} />
      <input type='checkbox' value='1234567890 < 1234567891' defaultChecked={true} tabIndex={0} />
      <input type='checkbox' value='1234567890 < 1234567891' defaultChecked={false} tabIndex={0} />
      <input type='checkbox' value='1234567890 < 1234567891' defaultChecked={false} tabIndex={0} />
    </form>
  )

  return () => (
    <html lang='en'>
      <body>
        <Content />
        <Form />
      </body>
    </html>
  )
}
