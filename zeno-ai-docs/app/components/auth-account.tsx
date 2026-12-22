'use client'

import {
  Button,
  IconButton,
  Modal,
  ModalClose,
  ModalContainer,
  ModalContent,
  ModalContentItem,
  ModalNavigation,
  SectionMessage,
  TextButton,
  Typography,
} from '@montage-ui/core'
import { IconCheck, IconLogoGoogleColor, IconPerson } from '@montage-ui/icon'
import { useState } from 'react'
import { useAuth } from './auth-provider'
import { BrandLogo } from './brand-logo'
import { MontageScope } from './montage-scope'
import styles from './auth-account.module.css'

export function AuthAccount() {
  const [open, setOpen] = useState(false)
  const { configured, error, loading, signInWithGoogle, signOut, user } = useAuth()
  const name = typeof user?.user_metadata?.full_name === 'string'
    ? user.user_metadata.full_name
    : 'Google 사용자'

  const accountLabel = user ? `${name} 계정` : configured ? '로그인' : '계정 안내'

  return (
    <MontageScope>
      <div className={`docs-navbar-account ${styles.root}`}>
        <IconButton
          aria-label={accountLabel}
          className={styles.trigger}
          onClick={() => setOpen(true)}
          size="small"
          title={accountLabel}
          variant="normal"
        >
          <IconPerson aria-hidden="true" height={20} width={20} />
          {user && <span aria-hidden="true" className={styles.onlineDot} />}
        </IconButton>

        <Modal open={open} onOpenChange={setOpen}>
          <ModalContainer className={styles.panel} resize="hug" size="small" variant="popup">
            <ModalNavigation trailingContent={<ModalClose aria-label="계정 창 닫기" />}>
              {configured || user ? '내 계정' : '계정 안내'}
            </ModalNavigation>
            <ModalContent>
              <ModalContentItem
                alignItems="stretch"
                className={styles.content}
                flexDirection="column"
                gap="18px"
              >
                <div className={styles.brand}>
                  <BrandLogo size={28} />
                  <Typography as="span" variant="headline1" weight="bold">
                    Zeno AI Docs
                  </Typography>
                </div>

                <div className={styles.intro}>
                  <Typography as="h2" variant="title3" weight="bold">
                    {user ? `${name}님, 반갑습니다` : configured ? 'Google 계정으로 로그인' : '로그인 없이 읽을 수 있어요'}
                  </Typography>
                  <p>
                    {user
                      ? 'Google 계정이 연결되어 있어요.'
                      : '문서 아래에서 ‘읽음으로 표시’를 누르면 이 브라우저에만 기록이 남아요.'}
                  </p>
                </div>

                {user ? (
                  <>
                    <div className={styles.identity}>
                      <IconPerson aria-hidden="true" height={20} width={20} />
                      <Typography className={styles.email} variant="body2">
                        {user.email ?? 'Google 계정'}
                      </Typography>
                    </div>
                    <div className={styles.sync} role="status">
                      <IconCheck aria-hidden="true" height={20} width={20} />
                      <Typography variant="label1-reading">
                        읽음 표시는 이 브라우저에만 저장돼요.
                      </Typography>
                    </div>
                    <TextButton
                      color="assistive"
                      disabled={loading}
                      onClick={() => void signOut()}
                    >
                      로그아웃
                    </TextButton>
                  </>
                ) : configured ? (
                  <>
                    <Button
                      color="assistive"
                      disabled={loading}
                      fullWidth
                      leadingContent={<IconLogoGoogleColor aria-hidden="true" height={20} width={20} />}
                      loading={loading}
                      onClick={() => void signInWithGoogle()}
                      size="large"
                      variant="outlined"
                    >
                      Google로 로그인
                    </Button>
                    <TextButton color="assistive" onClick={() => setOpen(false)}>
                      로그인 없이 읽기
                    </TextButton>
                  </>
                ) : (
                  <Button fullWidth onClick={() => setOpen(false)} size="large">
                    위키로 돌아가기
                  </Button>
                )}

                {error && (
                  <SectionMessage role="alert" variant="cautionary">
                    {error}
                  </SectionMessage>
                )}
              </ModalContentItem>
            </ModalContent>
          </ModalContainer>
        </Modal>
      </div>
    </MontageScope>
  )
}
