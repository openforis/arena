import { useCallback } from 'react'
import classNames from 'classnames'
import { useNavigate } from 'react-router'

import { Button, ButtonProps } from './Button'

type ButtonBackProps = Omit<ButtonProps, 'onClick'> & {
  // default: goes back to the previous page
  onClick?: () => void
}

export const ButtonBack = (props: ButtonBackProps) => {
  const { className, label = 'common.back', onClick, ...otherProps } = props

  const navigate = useNavigate()

  const goBack = useCallback(() => navigate(-1), [navigate])

  return (
    <Button
      {...otherProps}
      className={classNames('btn-secondary btn-back', className)}
      label={label}
      onClick={onClick ?? goBack}
      variant="outlined"
    />
  )
}
