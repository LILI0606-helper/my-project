<template>
    <div class="chat-window">
      <div class="chat-header" v-if="currentChat">
        <div class="d-flex align-items-center">
          <img v-if="currentChat.type === 'friend'" :src="currentChat.avatar" class="rounded-circle me-2" alt="头像" width="40">
          <div v-else class="rounded-circle bg-primary d-flex align-items-center justify-content-center me-2" style="width: 40px; height: 40px;">
            <i class="bi bi-people-fill text-white"></i>
          </div>
          <div>
            <h6 class="mb-0">{{ currentChat.name }}</h6>
            <small class="text-muted">{{ currentChat.status || '在线' }}</small>
          </div>
        </div>
        <div>
          <button class="btn btn-sm btn-outline-secondary me-2" @click="startVoiceCall">
            <i class="bi bi-telephone"></i>
          </button>
          <button class="btn btn-sm btn-outline-secondary me-2" @click="startVideoCall">
            <i class="bi bi-camera-video"></i>
          </button>
          <button class="btn btn-sm btn-outline-secondary" @click="showChatInfo">
            <i class="bi bi-three-dots-vertical"></i>
          </button>
        </div>
      </div>
      
      <div class="chat-messages" ref="messagesContainer">
        <div v-if="messages.length === 0" class="empty-chat">
          <div class="text-center py-5">
            <i class="bi bi-chat-dots fa-3x text-muted mb-3"></i>
            <h5>开始聊天</h5>
            <p class="text-muted">发送第一条消息</p>
          </div>
        </div>
        
        <div v-else>
          <div v-for="(message, index) in messages" :key="index" :class="['message-wrapper', message.sender === 'me' ? 'sent' : 'received']">
            <div class="message-content">
              <div v-if="message.sender !== 'me'" class="message-sender">{{ message.senderName }}</div>
              <div class="message-bubble">
                <div v-if="message.type === 'text'" class="message-text">{{ message.text }}</div>
                <div v-else-if="message.type === 'image'" class="message-image">
                  <img :src="message.url" alt="图片" @click="viewImage(message.url)">
                </div>
                <div v-else-if="message.type === 'file'" class="message-file">
                  <i class="bi bi-file-earmark"></i>
                  <span>{{ message.fileName }}</span>
                  <a :href="message.url" download class="btn btn-sm btn-outline-primary ms-2">
                    <i class="bi bi-download"></i>
                  </a>
                </div>
              </div>
              <div class="message-time">{{ formatTime(message.time) }}</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="chat-input">
        <div class="input-group">
          <button class="btn btn-outline-secondary" type="button" @click="showEmojiPicker">
            <i class="bi bi-emoji-smile"></i>
          </button>
          <button class="btn btn-outline-secondary" type="button" @click="attachFile">
            <i class="bi bi-paperclip"></i>
          </button>
          <input 
            type="text" 
            class="form-control" 
            placeholder="输入消息..." 
            v-model="newMessage"
            @keyup.enter="sendMessage"
            ref="messageInput"
          >
          <button class="btn btn-primary" type="button" @click="sendMessage" :disabled="!newMessage.trim()">
            <i class="bi bi-send"></i>
          </button>
        </div>
        
        <div class="mt-2 d-flex justify-content-between">
          <div>
            <button class="btn btn-sm btn-outline-secondary me-2" @click="sendImage">
              <i class="bi bi-image"></i> 图片
            </button>
            <button class="btn btn-sm btn-outline-secondary" @click="sendFile">
              <i class="bi bi-file-earmark"></i> 文件
            </button>
          </div>
          <div>
            <button class="btn btn-sm btn-outline-secondary" @click="startRecording" v-if="!recording">
              <i class="bi bi-mic"></i> 语音
            </button>
            <button class="btn btn-sm btn-outline-danger" @click="stopRecording" v-else>
              <i class="bi bi-stop-circle"></i> 停止
            </button>
          </div>
        </div>
      </div>
      
      <!-- 语音消息录制弹窗 -->
      <div class="modal fade" id="voiceMessageModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-body text-center">
              <div class="mb-3">
                <div class="recording-indicator">
                  <i class="bi bi-mic-fill fa-3x text-danger"></i>
                </div>
              </div>
              <h5>正在录制语音消息</h5>
              <p class="text-muted">{{ formatRecordingTime(recordingTime) }}</p>
              <button class="btn btn-danger" @click="stopRecording">
                <i class="bi bi-stop-circle"></i> 停止录制
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 图片查看器 -->
      <div class="modal fade" id="imageViewerModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">图片预览</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body text-center">
              <img :src="viewingImage" class="img-fluid" alt="图片预览">
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">关闭</button>
              <button type="button" class="btn btn-primary" @click="downloadImage(viewingImage)">
                <i class="bi bi-download"></i> 下载
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 表情选择器 -->
      <div class="emoji-picker" v-if="showEmojiPickerFlag" ref="emojiPicker">
        <div class="emoji-picker-header">
          <div class="emoji-categories">
            <button 
              v-for="category in emojiCategories" 
              :key="category.name" 
              class="btn btn-sm"
              :class="{ active: activeEmojiCategory === category.name }"
              @click="activeEmojiCategory = category.name"
            >
              <i :class="category.icon"></i>
            </button>
          </div>
          <button class="btn btn-sm btn-close" @click="showEmojiPickerFlag = false"></button>
        </div>
        <div class="emoji-list">
          <button 
            v-for="emoji in filteredEmojis" 
            :key="emoji" 
            class="emoji-btn"
            @click="insertEmoji(emoji)"
          >
            {{ emoji }}
          </button>
        </div>
      </div>
      
      <!-- 文件上传输入框 -->
      <input type="file" ref="fileInput" style="display: none" @change="handleFileUpload">
      <input type="file" ref="imageInput" style="display: none" accept="image/*" @change="handleImageUpload">
    </div>
  </template>
  
  <script>
  import { mapActions } from 'vuex'
  import { Modal } from 'bootstrap'
  
  export default {
    name: 'ChatWindow',
    props: {
      currentChat: {
        type: Object,
        required: true
      }
    },
    data() {
      return {
        messages: [],
        newMessage: '',
        recording: false,
        recordingTime: 0,
        recordingTimer: null,
        showEmojiPickerFlag: false,
        activeEmojiCategory: 'smileys',
        viewingImage: '',
        voiceMessageModal: null,
        imageViewerModal: null,
        emojiCategories: [
          { name: 'smileys', icon: 'bi bi-emoji-smile' },
          { name: 'people', icon: 'bi bi-people' },
          { name: 'animals', icon: 'bi bi-emoji-heart-eyes' },
          { name: 'food', icon: 'bi bi-emoji-laughing' },
          { name: 'activities', icon: 'bi bi-emoji-wink' },
          { name: 'travel', icon: 'bi bi-emoji-neutral' },
          { name: 'objects', icon: 'bi bi-emoji-frown' },
          { name: 'symbols', icon: 'bi bi-emoji-angry' },
          { name: 'flags', icon: 'bi bi-flag' }
        ],
        emojis: {
          smileys: ['😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗', '🤔', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬', '🙄', '😯', '😦', '😧', '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '🤐', '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕', '🤑', '🤠', '😈', '👿', '👹', '👺', '🤡', '💩', '👻', '💀', '☠️', '👽', '👾', '🤖', '🎃', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾'],
          people: ['👶', '🧒', '👦', '👧', '🧑', '👱', '👨', '🧔', '👨‍🦰', '👨‍🦱', '👨‍🦳', '👨‍🦲', '👩', '👩‍🦰', '👩‍🦱', '👩‍🦳', '👩‍🦲', '🧓', '👴', '👵', '🙍', '🙍‍♂️', '🙍‍♀️', '🙎', '🙎‍♂️', '🙎‍♀️', '🙏', '🙇', '🙇‍♂️', '🙇‍♀️', '💁', '💁‍♂️', '💁‍♀️', '🙅', '🙅‍♂️', '🙅‍♀️', '🙆', '🙆‍♂️', '🙆‍♀️', '💂', '💂‍♂️', '💂‍♀️', '🕵️', '🕵️‍♂️', '🕵️‍♀️', '💃', '🕺', '👯', '👯‍♂️', '👯‍♀️', '🕴', '👩‍💼', '👨‍💼', '👩‍🎓', '👨‍🎓', '👩‍🏫', '👨‍🏫', '👩‍⚕️', '👨‍⚕️', '👩‍🌾', '👨‍🌾', '👩‍🍳', '👨‍🍳', '👩‍🔧', '👨‍🔧', '👩‍🏭', '👨‍🏭', '👩‍💻', '👨‍💻', '👩‍💼', '👨‍💼', '👩‍🔬', '👨‍🔬', '👩‍🎨', '👨‍🎨', '👩‍🚒', '👨‍🚒', '👮', '👮‍♂️', '👮‍♀️', '👷', '👷‍♂️', '👷‍♀️', '💂', '💂‍♂️', '💂‍♀️', '🕵️', '🕵️‍♂️', '🕵️‍♀️', '👳', '👳‍♂️', '👳‍♀️', '👲', '🧕', '🧔', '👱', '👨‍🦰', '👨‍🦱', '👨‍🦳', '👨‍🦲', '👩', '👩‍🦰', '👩‍🦱', '👩‍🦳', '👩‍🦲', '🦸', '🦸‍♂️', '🦸‍♀️', '🦹', '🦹‍♂️', '🦹‍♀️'],
          animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐽', '🐸', '🐵', '🙈', '🙉', '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦟', '🦗', '🕷', '🕸', '🦂', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🐋', '🦈', '🐊', '🐅', '🐆', '🦓', '🦍', '🦏', '🐘', '🦛', '🐪', '🐫', '🦒', '🐃', '🐂', '🐄', '🐎', '🐖', '🐏', '🐑', '🦙', '🐐', '🦌', '🐕', '🐩', '🦮', '🐈', '🐓', '🦃', '🕊', '🦅', '🦆', '🦢', '🦉', '🦚', '🦜', '🦩', '🐇', '🦝', '🦨', '🦡', '🦦', '🦥', '🐁', '🐀', '🐿'],
          food: ['🍏', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶', '🌽', '🥕', '🫒', '🧄', '🧅', '🥔', '🍠', '🥐', '🥯', '🍞', '🥖', '🥨', '🧀', '🥚', '🍳', '🧈', '🥞', '🧇', '🥓', '🥩', '🍗', '🍖', '🌭', '🍔', '🍟', '🍕', '🥪', '🥙', '🧆', '🌮', '🌯', '🥗', '🥘', '🫕', '🥫', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱', '🥟', '🦪', '🍤', '🍙', '🍚', '🍘', '🍥', '🥠', '🥮', '🍢', '🍡', '🍧', '🍨', '🍦', '🥧', '🧁', '🍰', '🎂', '🍮', '🍭', '🍬', '🍫', '🍿', '🍩', '🍪', '🌰', '🥜', '🍯', '🥛', '🍼', '🫖', '☕', '🍵', '🧃', '🥤', '🧋', '🍶', '🍺', '🍻', '🥂', '🍷', '🥃', '🍸', '🍹', '🧉', '🍾', '🧊', '🥄', '🍴', '🍽', '🥣', '🥡', '🥢', '🧂'],
          activities: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🪀', '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🪃', '🥅', '⛳', '🪁', '🏹', '🎣', '🤿', '🥊', '🥋', '🎽', '🛹', '🛼', '🛷', '⛸', '🥌', '🎿', '⛷', '🏂', '🪂', '🏋️', '🏋️‍♂️', '🏋️‍♀️', '🤼', '🤼‍♂️', '🤼‍♀️', '🤸', '🤸‍♂️', '🤸‍♀️', '⛹️', '⛹️‍♂️', '⛹️‍♀️', '🤺', '🤾', '🤾‍♂️', '🤾‍♀️', '🏌️', '🏌️‍♂️', '🏌️‍♀️', '🏇', '🧘', '🧘‍♂️', '🧘‍♀️', '🏄', '🏄‍♂️', '🏄‍♀️', '🏊', '🏊‍♂️', '🏊‍♀️', '🤽', '🤽‍♂️', '🤽‍♀️', '🚣', '🚣‍♂️', '🚣‍♀️', '🧗', '🧗‍♂️', '🧗‍♀️', '🚴', '🚴‍♂️', '🚴‍♀️', '🚵', '🚵‍♂️', '🚵‍♀️'],
          travel: ['🚗', '🚕', '🚙', '🚌', '🚎', '🏎', '🚓', '🚑', '🚒', '🚐', '🛻', '🚚', '🚛', '🚜', '🦯', '🦽', '🦼', '🛴', '🚲', '🛵', '🏍', '🛺', '🚨', '🚔', '🚍', '🚘', '🚖', '🚡', '🚠', '🚟', '🚃', '🚋', '🚞', '🚝', '🚄', '🚅', '🚈', '🚂', '🚆', '🚇', '🚊', '🚉', '✈️', '🛫', '🛬', '🛩', '💺', '🚁', '🚟', '🚀', '🛸', '🛶', '⛵', '🚤', '🛥', '🛳', '⛴', '⛽', '🚧', '🚦', '🚥', '🚏', '🗺', '🗿', '🗽', '🗼', '🏰', '🏯', '🏟', '🎡', '🎢', '🎠', '⛲', '⛱', '🏖', '🏝', '🏜', '🌋', '⛰', '🏔', '🗻', '🏕', '⛺', '🛖', '🏠', '🏡', '🏘', '🏚', '🏗', '🏭', '🏢', '🏬', '🏣', '🏤', '🏥', '🏦', '🏨', '🏩', '🏪', '🏫', '🏬', '🏭', '🏯', '🏰', '💒', '🗼', '🗽', '⛪', '🕌', '🕍', '🛕', '🕋', '⛩', '🛤', '🛣', '🗾', '🎑', '🏞', '🌅', '🌄', '🌠', '🎇', '🎆', '🌇', '🌆', '🏙', '🌃', '🌌', '🌉', '🌁'],
          objects: ['⌚', '📱', '📲', '💻', '⌨', '🖥', '🖨', '🖱', '🖲', '🕹', '🗜', '💽', '💾', '💿', '📀', '📼', '📷', '📸', '📹', '🎥', '📺', '📻', '🎙', '🎚', '🎛', '⏱', '⏲', '⏰', '🕰', '⌛', '⏳', '📡', '🔋', '🔌', '💡', '🔦', '🕯', '🪔', '🧯', '🛢', '💸', '💵', '💴', '💶', '💷', '🪙', '💰', '💳', '💎', '⚖', '🪜', '🧰', '🪛', '🔧', '🔨', '⚒', '🛠', '⛏', '⚙', '🪤', '🧱', '⛓', '🧲', '🔫', '💣', '🧨', '🪓', '🔪', '🗡', '⚔', '🛡', '🚬', '⚰', '⚱', '🏺', '🔮', '📿', '🧿', '💈', '⚗', '🔭', '🔬', '🕳', '🩹', '🩺', '💊', '💉', '🩸', '🧬', '🦠', '🧹', '🪠', '🧺', '🧻', '🚽', '🚰', '🚿', '🛁', '🛀', '🧼', '🪥', '🪒', '🧽', '🪣', '🧴', '🛎', '🔑', '🗝', '🚪', '🪑', '🛋', '🛏', '🛌', '🧸', '🪆', '🖼', '🪞', '🪟', '🛍', '🛒', '🎁', '🎈', '🎏', '🎀', '🪄', '🪅', '🎊', '🎉', '🎎', '🏮', '🎐', '🧧', '✉️', '📩', '📨', '📧', '💌', '📥', '📤', '📦', '🏷', '🪧', '📪', '📫', '📬', '📭', '📯', '📜', '📃', '📄', '📑', '🧾', '📊', '📈', '📉', '🗒', '🗓', '🗑', '📋', '📁', '🗂', '🗄', '🗃', '🗳', '🗞', '📰', '📓', '📔', '📒', '📕', '📗', '📘', '📙', '📚', '📖', '🔖', '🧷', '🔗', '📎', '🖇', '📐', '📏', '🧮', '📌', '✒️', '✏️', '🔍', '🔎', '🔏', '🔐', '🔒', '🔓'],
          symbols: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️', '✝️', '☪️', '🕉️', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️', '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓', '⛎', '🆔', '⚛️', '🉑', '☢️', '☣️', '📴', '🆚', '📳', '🈶', '🈚', '🈸', '🈺', '🈷', '✅', '🈲', '🅰️', '🆎', '🆑', '🅾️', '🆘', '❌', '🆗', '🆙', '🆒', '🆕', '🆓', '0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟', '🔢', '#️⃣', '*️⃣', '⏏️', '▶️', '⏸', '⏯', '⏹', '⏺', '⏭', '⏮', '⏩', '⏪', '⏫', '⏬', '◀️', '🔼', '🔽', '➡️', '⬅️', '⬆️', '⬇️', '↗️', '↘️', '↙️', '↖️', '↕️', '↔️', '↪', '↩', '⤴️', '⤵️', '🔀', '🔁', '🔃', '🎵', '🎶', '➕', '➖', '✖️', '➗', '♾', '💲', '💱', '™️', '©️', '®️', '〰️', '➰', '➿', '🔚', '🔙', '🔛', '🔝', '🔜', '✔️', '☑️', '🔘', '🔴', '🟠', '🟡', '🟢', '🔵', '🟣', '⚫', '⚪', '🟤', '🔺', '🔻', '🔸', '🔹', '🔶', '🔷', '🔳', '🔲', '▪️', '▫️', '◾', '◽', '◼️', '◻️', '🟥', '🟧', '🟨', '🟩', '🟦', '🟪', '⬛', '⬜', '🟫', '🔈', '🔇', '🔉', '🔊', '🔔', '🔕', '📣', '📢', '💬', '💭', '♀️', '♂️', '⚧', '✡️', '☪️', '🕉️', '☸️', '✝️', '☦️', '☯️', '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓', '⛎', '🆔', '⚛️', '🉑', '☢️', '☣️', '📴', '🆚', '📳', '🈶', '🈚', '🈸', '🈺', '🈷', '✅', '🈲', '🅰️', '🆎', '🆑', '🅾️', '🆘', '❌', '🆗', '🆙', '🆒', '🆕', '🆓', '0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟', '🔢', '#️⃣', '*️⃣', '⏏️', '▶️', '⏸', '⏯', '⏹', '⏺', '⏭', '⏮', '⏩', '⏪', '⏫', '⏬', '◀️', '🔼', '🔽', '➡️', '⬅️', '⬆️', '⬇️', '↗️', '↘️', '↙️', '↖️', '↕️', '↔️', '↪', '↩', '⤴️', '⤵️', '🔀', '🔁', '🔃', '🎵', '🎶', '➕', '➖', '✖️', '➗', '♾', '💲', '💱', '™️', '©️', '®️', '〰️', '➰', '➿', '🔚', '🔙', '🔛', '🔝', '🔜', '✔️', '☑️', '🔘', '🔴', '🟠', '🟡', '🟢', '🔵', '🟣', '⚫', '⚪', '🟤', '🔺', '🔻', '🔸', '🔹', '🔶', '🔷', '🔳', '🔲', '▪️', '▫️', '◾', '◽', '◼️', '◻️', '🟥', '🟧', '🟨', '🟩', '🟦', '🟪', '⬛', '⬜', '🟫', '🔈', '🔇', '🔉', '🔊', '🔔', '🔕', '📣', '📢', '💬', '💭', '♀️', '♂️', '⚧'],
          flags: ['🏁', '🚩', '🎌', '🏴', '🏳️', '🏳️‍🌈', '🏳️‍⚧️', '🏴‍☠️', '🇦🇨', '🇦🇩', '🇦🇪', '🇦🇫', '🇦🇬', '🇦🇮', '🇦🇱', '🇦🇲', '🇦🇴', '🇦🇶', '🇦🇷', '🇦🇸', '🇦🇹', '🇦🇺', '🇦🇼', '🇦🇽', '🇦🇿', '🇧🇦', '🇧🇧', '🇧🇩', '🇧🇪', '🇧🇫', '🇧🇬', '🇧🇭', '🇧🇮', '🇧🇯', '🇧🇱', '🇧🇲', '🇧🇳', '🇧🇴', '🇧🇶', '🇧🇷', '🇧🇸', '🇧🇹', '🇧🇻', '🇧🇼', '🇧🇾', '🇧🇿', '🇨🇦', '🇨🇨', '🇨🇩', '🇨🇫', '🇨🇬', '🇨🇭', '🇨🇮', '🇨🇰', '🇨🇱', '🇨🇲', '🇨🇳', '🇨🇴', '🇨🇵', '🇨🇷', '🇨🇺', '🇨🇻', '🇨🇼', '🇨🇽', '🇨🇾', '🇨🇿', '🇩🇪', '🇩🇯', '🇩🇰', '🇩🇲', '🇩🇴', '🇩🇿', '🇪🇦', '🇪🇨', '🇪🇪', '🇪🇬', '🇪🇭', '🇪🇷', '🇪🇸', '🇪🇹', '🇪🇺', '🇫🇮', '🇫🇯', '🇫🇰', '🇫🇲', '🇫🇴', '🇫🇷', '🇬🇦', '🇬🇧', '🇬🇩', '🇬🇪', '🇬🇫', '🇬🇬', '🇬🇭', '🇬🇮', '🇬🇱', '🇬🇲', '🇬🇳', '🇬🇵', '🇬🇶', '🇬🇷', '🇬🇸', '🇬🇹', '🇬🇺', '🇬🇼', '🇬🇾', '🇭🇰', '🇭🇲', '🇭🇳', '🇭🇷', '🇭🇹', '🇭🇺', '🇮🇩', '🇮🇪', '🇮🇱', '🇮🇲', '🇮🇳', '🇮🇴', '🇮🇶', '🇮🇷', '🇮🇸', '🇮🇹', '🇯🇪', '🇯🇲', '🇯🇴', '🇯🇵', '🇰🇪', '🇰🇬', '🇰🇭', '🇰🇮', '🇰🇲', '🇰🇳', '🇰🇵', '🇰🇷', '🇰🇼', '🇰🇾', '🇰🇿', '🇱🇦', '🇱🇧', '🇱🇨', '🇱🇮', '🇱🇰', '🇱🇷', '🇱🇸', '🇱🇹', '🇱🇺', '🇱🇻', '🇱🇾', '🇲🇦', '🇲🇨', '🇲🇩', '🇲🇪', '🇲🇫', '🇲🇬', '🇲🇭', '🇲🇰', '🇲🇱', '🇲🇲', '🇲🇳', '🇲🇴', '🇲🇵', '🇲🇶', '🇲🇷', '🇲🇸', '🇲🇹', '🇲🇺', '🇲🇻', '🇲🇼', '🇲🇽', '🇲🇾', '🇲🇿', '🇳🇦', '🇳🇨', '🇳🇪', '🇳🇫', '🇳🇬', '🇳🇮', '🇳🇱', '🇳🇴', '🇳🇵', '🇳🇷', '🇳🇺', '🇳🇿', '🇴🇲', '🇵🇦', '🇵🇪', '🇵🇫', '🇵🇬', '🇵🇭', '🇵🇰', '🇵🇱', '🇵🇲', '🇵🇳', '🇵🇷', '🇵🇸', '🇵🇹', '🇵🇼', '🇵🇾', '🇶🇦', '🇷🇪', '🇷🇴', '🇷🇸', '🇷🇺', '🇷🇼', '🇸🇦', '🇸🇧', '🇸🇨', '🇸🇩', '🇸🇪', '🇸🇬', '🇸🇭', '🇸🇮', '🇸🇯', '🇸🇰', '🇸🇱', '🇸🇲', '🇸🇳', '🇸🇴', '🇸🇷', '🇸🇸', '🇸🇹', '🇸🇻', '🇸🇽', '🇸🇾', '🇸🇿', '🇹🇨', '🇹🇩', '🇹🇫', '🇹🇬', '🇹🇭', '🇹🇯', '🇹🇰', '🇹🇱', '🇹🇲', '🇹🇳', '🇹🇴', '🇹🇷', '🇹🇹', '🇹🇻', '🇹🇼', '🇹🇿', '🇺🇦', '🇺🇬', '🇺🇲', '🇺🇸', '🇺🇾', '🇺🇿', '🇻🇦', '🇻🇨', '🇻🇪', '🇻🇬', '🇻🇮', '🇻🇳', '🇻🇺', '🇼🇫', '🇼🇸', '🇽🇰', '🇾🇪', '🇾🇹', '🇿🇦', '🇿🇲', '🇿🇼']
        }
      }
    },
    computed: {
      filteredEmojis() {
        return this.emojis[this.activeEmojiCategory] || []
      }
    },
    methods: {
      ...mapActions('chat', ['sendMessage', 'fetchMessages', 'markAsRead']),
      async loadMessages() {
        try {
          const chatId = this.currentChat.type === 'friend' ? this.currentChat.id : this.currentChat.id
          this.messages = await this.fetchMessages(chatId)
          
          // 标记消息为已读
          await this.markAsRead(chatId)
          
          // 滚动到底部
          this.$nextTick(() => {
            this.scrollToBottom()
          })
        } catch (error) {
          console.error('加载消息失败:', error)
        }
      },
      async sendMessage() {
        if (!this.newMessage.trim()) {
          return
        }
        
        try {
          const messageData = {
            chatId: this.currentChat.type === 'friend' ? this.currentChat.id : this.currentChat.id,
            type: 'text',
            text: this.newMessage
          }
          
          await this.sendMessage(messageData)
          
          // 清空输入框
          this.newMessage = ''
          
          // 重新加载消息
          await this.loadMessages()
        } catch (error) {
          console.error('发送消息失败:', error)
        }
      },
      scrollToBottom() {
        const container = this.$refs.messagesContainer
        if (container) {
          container.scrollTop = container.scrollHeight
        }
      },
      formatTime(time) {
        const date = new Date(time)
        const now = new Date()
        
        // 如果是今天的消息，只显示时间
        if (date.toDateString() === now.toDateString()) {
          return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        
        // 如果是昨天的消息，显示"昨天 时间"
        const yesterday = new Date(now)
        yesterday.setDate(yesterday.getDate() - 1)
        if (date.toDateString() === yesterday.toDateString()) {
          return `昨天 ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
        }
        
        // 如果是本周的消息，显示星期几 时间
        const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
        const dayOfWeek = days[date.getDay()]
        const weekAgo = new Date(now)
        weekAgo.setDate(weekAgo.getDate() - 7)
        if (date > weekAgo) {
          return `${dayOfWeek} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
        }
        // 如果是更早的消息，显示日期 时间
        return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    },
    startVoiceCall() {
      // 开始语音通话
      this.$store.dispatch('setError', { message: '语音通话功能正在开发中', type: 'info' })
    },
    startVideoCall() {
      // 开始视频通话
      this.$store.dispatch('setError', { message: '视频通话功能正在开发中', type: 'info' })
    },
    showChatInfo() {
      // 显示聊天信息
      this.$store.dispatch('setError', { message: '聊天信息功能正在开发中', type: 'info' })
    },
    showEmojiPicker() {
      this.showEmojiPickerFlag = !this.showEmojiPickerFlag
      
      if (this.showEmojiPickerFlag) {
        // 点击其他地方关闭表情选择器
        this.$nextTick(() => {
          document.addEventListener('click', this.closeEmojiPicker)
        })
      } else {
        document.removeEventListener('click', this.closeEmojiPicker)
      }
    },
    closeEmojiPicker(event) {
      const emojiPicker = this.$refs.emojiPicker
      if (emojiPicker && !emojiPicker.contains(event.target)) {
        this.showEmojiPickerFlag = false
        document.removeEventListener('click', this.closeEmojiPicker)
      }
    },
    insertEmoji(emoji) {
      // 在光标位置插入表情
      const input = this.$refs.messageInput
      const start = input.selectionStart
      const end = input.selectionEnd
      const text = this.newMessage
      const beforeText = text.substring(0, start)
      const afterText = text.substring(end)
      
      this.newMessage = beforeText + emoji + afterText
      
      // 设置光标位置
      this.$nextTick(() => {
        input.focus()
        input.setSelectionRange(start + emoji.length, start + emoji.length)
      })
    },
    attachFile() {
      // 附加文件
      this.$refs.fileInput.click()
    },
    sendImage() {
      // 发送图片
      this.$refs.imageInput.click()
    },
    sendFile() {
      // 发送文件
      this.$refs.fileInput.click()
    },
    handleFileUpload(event) {
      const file = event.target.files[0]
      if (!file) return
      
      // 这里应该上传文件到服务器
      console.log('上传文件:', file)
      
      // 模拟上传成功
      setTimeout(() => {
        const messageData = {
          chatId: this.currentChat.type === 'friend' ? this.currentChat.id : this.currentChat.id,
          type: 'file',
          fileName: file.name,
          url: URL.createObjectURL(file)
        }
        
        this.sendMessage(messageData)
          .then(() => {
            // 重新加载消息
            this.loadMessages()
          })
          .catch(error => {
            console.error('发送文件失败:', error)
          })
        
        // 清空文件输入
        event.target.value = ''
      }, 1000)
    },
    handleImageUpload(event) {
      const file = event.target.files[0]
      if (!file) return
      
      // 检查文件类型
      if (!file.type.startsWith('image/')) {
        this.$store.dispatch('setError', { message: '请选择图片文件', type: 'warning' })
        return
      }
      
      // 这里应该上传图片到服务器
      console.log('上传图片:', file)
      
      // 模拟上传成功
      setTimeout(() => {
        const messageData = {
          chatId: this.currentChat.type === 'friend' ? this.currentChat.id : this.currentChat.id,
          type: 'image',
          url: URL.createObjectURL(file)
        }
        
        this.sendMessage(messageData)
          .then(() => {
            // 重新加载消息
            this.loadMessages()
          })
          .catch(error => {
            console.error('发送图片失败:', error)
          })
        
        // 清空文件输入
        event.target.value = ''
      }, 1000)
    },
    viewImage(url) {
      // 查看图片
      this.viewingImage = url
      const modal = new Modal(document.getElementById('imageViewerModal'))
      modal.show()
    },
    downloadImage(url) {
      // 下载图片
      const link = document.createElement('a')
      link.href = url
      link.download = 'image.jpg'
      link.click()
    },
    startRecording() {
      // 开始录制语音消息
      this.recording = true
      this.recordingTime = 0
      
      // 显示录制弹窗
      this.voiceMessageModal = new Modal(document.getElementById('voiceMessageModal'))
      this.voiceMessageModal.show()
      
      // 开始计时
      this.recordingTimer = setInterval(() => {
        this.recordingTime++
      }, 1000)
    },
    stopRecording() {
      // 停止录制语音消息
      this.recording = false
      
      // 清除计时器
      if (this.recordingTimer) {
        clearInterval(this.recordingTimer)
        this.recordingTimer = null
      }
      
      // 隐藏录制弹窗
      if (this.voiceMessageModal) {
        this.voiceMessageModal.hide()
      }
      
      // 如果录制时间太短，不发送
      if (this.recordingTime < 1) {
        this.$store.dispatch('setError', { message: '录制时间太短', type: 'warning' })
        return
      }
      
      // 这里应该上传语音消息到服务器
      console.log('录制语音消息，时长:', this.recordingTime, '秒')
      
      // 模拟上传成功
      setTimeout(() => {
        const messageData = {
          chatId: this.currentChat.type === 'friend' ? this.currentChat.id : this.currentChat.id,
          type: 'voice',
          duration: this.recordingTime,
          url: 'voice-message.mp3' // 这里应该是实际的URL
        }
        
        this.sendMessage(messageData)
          .then(() => {
            // 重新加载消息
            this.loadMessages()
          })
          .catch(error => {
            console.error('发送语音消息失败:', error)
          })
        
        // 重置录制时间
        this.recordingTime = 0
      }, 1000)
    },
    formatRecordingTime(seconds) {
      // 格式化录制时间
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
  },
  watch: {
    currentChat: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.loadMessages()
        }
      }
    }
  },
  mounted() {
    // 初始化模态框
    this.voiceMessageModal = new Modal(document.getElementById('voiceMessageModal'), {
      backdrop: 'static',
      keyboard: false
    })
    
    this.imageViewerModal = new Modal(document.getElementById('imageViewerModal'))
    
    // 聚焦到输入框
    this.$refs.messageInput.focus()
  },
  beforeDestroy() {
    // 清除计时器
    if (this.recordingTimer) {
      clearInterval(this.recordingTimer)
    }
    
    // 移除事件监听器
    document.removeEventListener('click', this.closeEmojiPicker)
  }
}
</script>

<style scoped>
.chat-window {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #fff;
  border-radius: 0.35rem;
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #e3e6f0;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  background-color: #f8f9fc;
}

.empty-chat {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.message-wrapper {
  margin-bottom: 1rem;
  display: flex;
}

.message-wrapper.sent {
  justify-content: flex-end;
}

.message-wrapper.received {
  justify-content: flex-start;
}

.message-content {
  max-width: 70%;
}

.message-sender {
  font-size: 0.75rem;
  color: #6c757d;
  margin-bottom: 0.25rem;
}

.message-wrapper.sent .message-sender {
  text-align: right;
}

.message-bubble {
  padding: 0.75rem;
  border-radius: 0.5rem;
  word-wrap: break-word;
}

.message-wrapper.sent .message-bubble {
  background-color: #4e73df;
  color: white;
  border-bottom-right-radius: 0.25rem;
}

.message-wrapper.received .message-bubble {
  background-color: #e9ecef;
  color: #333;
  border-bottom-left-radius: 0.25rem;
}

.message-text {
  margin: 0;
}

.message-image img {
  max-width: 100%;
  max-height: 200px;
  border-radius: 0.35rem;
  cursor: pointer;
}

.message-image img:hover {
  opacity: 0.9;
}

.message-file {
  display: flex;
  align-items: center;
}

.message-time {
  font-size: 0.75rem;
  color: #6c757d;
  margin-top: 0.25rem;
}

.message-wrapper.sent .message-time {
  text-align: right;
}

.chat-input {
  padding: 1rem;
  border-top: 1px solid #e3e6f0;
}

.emoji-picker {
  position: absolute;
  bottom: 100%;
  left: 0;
  width: 300px;
  max-height: 300px;
  background-color: white;
  border: 1px solid #e3e6f0;
  border-radius: 0.35rem;
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
  z-index: 1000;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.emoji-picker-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
  border-bottom: 1px solid #e3e6f0;
}

.emoji-categories {
  display: flex;
  gap: 0.25rem;
}

.emoji-categories .btn {
  padding: 0.25rem;
  border-radius: 0.25rem;
}

.emoji-categories .btn.active {
  background-color: #4e73df;
  color: white;
}

.emoji-list {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.emoji-btn {
  background: none;
  border: none;
  font-size: 1.25rem;
  padding: 0.25rem;
  border-radius: 0.25rem;
  cursor: pointer;
}

.emoji-btn:hover {
  background-color: #f8f9fc;
}

.recording-indicator {
  display: inline-block;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.7;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
