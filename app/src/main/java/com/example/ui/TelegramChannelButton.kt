package com.example.ui

import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.R
import com.example.ui.theme.InterFont

/** ZN META TOOLS Telegram channel. Tapping the button opens this link. */
const val TELEGRAM_CHANNEL_URL = "https://t.me/ZYNTRONOVYX"

@Composable
fun TelegramChannelButton(modifier: Modifier = Modifier) {
  val context = LocalContext.current
  Row(
    modifier =
      modifier
        .fillMaxWidth()
        .height(50.dp)
        .clip(RoundedCornerShape(16.dp))
        .background(
          Brush.horizontalGradient(listOf(Color(0xFF229ED9), Color(0xFF1B7FB8)))
        )
        .border(1.dp, Color(0x66BFE9FF), RoundedCornerShape(16.dp))
        .clickable {
          // Opens the Telegram app when installed, otherwise the browser.
          val intent = Intent(Intent.ACTION_VIEW, Uri.parse(TELEGRAM_CHANNEL_URL))
          try {
            context.startActivity(intent)
          } catch (e: ActivityNotFoundException) {
            // No app/browser can open the link; ignore the tap.
          }
        }
        .testTag("telegram_channel_button"),
    verticalAlignment = Alignment.CenterVertically,
    horizontalArrangement = Arrangement.Center,
  ) {
    Icon(
      imageVector = Icons.AutoMirrored.Filled.Send,
      contentDescription = null,
      tint = Color.White,
      modifier = Modifier.size(18.dp),
    )
    Spacer(modifier = Modifier.width(10.dp))
    Text(
      text = stringResource(R.string.telegram_channel).uppercase(),
      fontFamily = InterFont,
      fontWeight = FontWeight.ExtraBold,
      fontSize = 13.sp,
      letterSpacing = 0.4.sp,
      color = Color.White,
    )
  }
}
